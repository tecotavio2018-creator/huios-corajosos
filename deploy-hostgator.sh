#!/bin/bash

# ============================================================================
# Script de Deploy - Huios Corajosos para HostGator
# ============================================================================
# Este script automatiza o deploy da aplicação para a HostGator
# Uso: bash deploy-hostgator.sh
# ============================================================================

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_header() {
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}========================================${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# ============================================================================
# CONFIGURAÇÕES
# ============================================================================

# Altere estes valores com suas informações da HostGator
HOSTGATOR_USER="seu_usuario_hostgator"
HOSTGATOR_HOST="seu_dominio.com"
HOSTGATOR_SSH_PORT="22"
HOSTGATOR_DEPLOY_PATH="/home/$HOSTGATOR_USER/public_html/huios-corajosos"
HOSTGATOR_SSH_KEY="$HOME/.ssh/hostgator_key"

# Variáveis de ambiente necessárias
DATABASE_URL="mysql://usuario:senha@localhost/huios_db"
JWT_SECRET="sua_chave_jwt_segura_aqui"
STRIPE_SECRET_KEY="sk_test_sua_chave_stripe"
STRIPE_WEBHOOK_SECRET="whsec_sua_chave_webhook"

# ============================================================================
# VALIDAÇÕES INICIAIS
# ============================================================================

print_header "Validando Configurações"

if [ -z "$HOSTGATOR_USER" ] || [ "$HOSTGATOR_USER" = "seu_usuario_hostgator" ]; then
    print_error "Configure HOSTGATOR_USER no script!"
    exit 1
fi

if [ -z "$HOSTGATOR_HOST" ] || [ "$HOSTGATOR_HOST" = "seu_dominio.com" ]; then
    print_error "Configure HOSTGATOR_HOST no script!"
    exit 1
fi

if [ ! -f "$HOSTGATOR_SSH_KEY" ]; then
    print_warning "Chave SSH não encontrada em $HOSTGATOR_SSH_KEY"
    print_warning "Certifique-se de ter configurado a chave SSH para HostGator"
fi

print_success "Configurações validadas"

# ============================================================================
# FASE 1: PREPARAÇÃO LOCAL
# ============================================================================

print_header "Fase 1: Preparação Local"

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    print_error "package.json não encontrado. Execute este script no diretório raiz do projeto!"
    exit 1
fi

print_success "Diretório do projeto validado"

# Limpar builds anteriores
print_warning "Limpando builds anteriores..."
rm -rf dist/ node_modules/.vite 2>/dev/null || true

# Instalar dependências
print_warning "Instalando dependências..."
pnpm install --frozen-lockfile

# Build da aplicação
print_warning "Compilando aplicação..."
pnpm build

print_success "Build concluído com sucesso"

# ============================================================================
# FASE 2: PREPARAÇÃO DO SERVIDOR
# ============================================================================

print_header "Fase 2: Preparação do Servidor HostGator"

# Criar diretório de deploy se não existir
ssh -i "$HOSTGATOR_SSH_KEY" -p "$HOSTGATOR_SSH_PORT" "$HOSTGATOR_USER@$HOSTGATOR_HOST" << EOF
    mkdir -p "$HOSTGATOR_DEPLOY_PATH"
    mkdir -p "$HOSTGATOR_DEPLOY_PATH/logs"
    mkdir -p "$HOSTGATOR_DEPLOY_PATH/uploads"
    echo "Diretórios criados com sucesso"
EOF

print_success "Diretórios do servidor preparados"

# ============================================================================
# FASE 3: UPLOAD DOS ARQUIVOS
# ============================================================================

print_header "Fase 3: Upload dos Arquivos"

print_warning "Enviando arquivos para HostGator..."

# Criar arquivo tar para upload mais rápido
tar --exclude='node_modules' \
    --exclude='.git' \
    --exclude='.env' \
    --exclude='dist' \
    --exclude='.manus-logs' \
    -czf huios-corajosos-build.tar.gz \
    dist/ \
    package.json \
    pnpm-lock.yaml \
    server/ \
    drizzle/ \
    shared/

# Upload via SCP
scp -i "$HOSTGATOR_SSH_KEY" -P "$HOSTGATOR_SSH_PORT" \
    huios-corajosos-build.tar.gz \
    "$HOSTGATOR_USER@$HOSTGATOR_HOST:$HOSTGATOR_DEPLOY_PATH/"

# Extrair no servidor
ssh -i "$HOSTGATOR_SSH_KEY" -p "$HOSTGATOR_SSH_PORT" "$HOSTGATOR_USER@$HOSTGATOR_HOST" << EOF
    cd "$HOSTGATOR_DEPLOY_PATH"
    tar -xzf huios-corajosos-build.tar.gz
    rm huios-corajosos-build.tar.gz
    echo "Arquivos extraídos com sucesso"
EOF

print_success "Arquivos enviados e extraídos"

# ============================================================================
# FASE 4: CONFIGURAÇÃO DO SERVIDOR
# ============================================================================

print_header "Fase 4: Configuração do Servidor"

# Criar arquivo .env no servidor
ssh -i "$HOSTGATOR_SSH_KEY" -p "$HOSTGATOR_SSH_PORT" "$HOSTGATOR_USER@$HOSTGATOR_HOST" << EOF
    cat > "$HOSTGATOR_DEPLOY_PATH/.env" << 'ENVEOF'
NODE_ENV=production
PORT=3000
DATABASE_URL=$DATABASE_URL
JWT_SECRET=$JWT_SECRET
STRIPE_SECRET_KEY=$STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=$STRIPE_WEBHOOK_SECRET
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_sua_chave_publica
VITE_APP_ID=seu_app_id
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
OAUTH_SERVER_URL=https://api.manus.im
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=sua_chave_forge
VITE_FRONTEND_FORGE_API_KEY=sua_chave_frontend_forge
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
OWNER_NAME=Seu Nome
OWNER_OPEN_ID=seu_open_id
ENVEOF
    
    echo "Arquivo .env criado"
EOF

print_success "Arquivo .env criado no servidor"

# ============================================================================
# FASE 5: INSTALAÇÃO DE DEPENDÊNCIAS NO SERVIDOR
# ============================================================================

print_header "Fase 5: Instalação de Dependências"

ssh -i "$HOSTGATOR_SSH_KEY" -p "$HOSTGATOR_SSH_PORT" "$HOSTGATOR_USER@$HOSTGATOR_HOST" << EOF
    cd "$HOSTGATOR_DEPLOY_PATH"
    
    # Verificar se pnpm está instalado
    if ! command -v pnpm &> /dev/null; then
        echo "Instalando pnpm..."
        npm install -g pnpm
    fi
    
    # Instalar dependências
    pnpm install --frozen-lockfile --prod
    
    echo "Dependências instaladas"
EOF

print_success "Dependências instaladas no servidor"

# ============================================================================
# FASE 6: CONFIGURAÇÃO DO PM2 (Process Manager)
# ============================================================================

print_header "Fase 6: Configuração do PM2"

# Criar arquivo ecosystem.config.js
cat > ecosystem.config.js << 'PMEOF'
module.exports = {
  apps: [{
    name: 'huios-corajosos',
    script: './dist/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production'
    },
    error_file: './logs/error.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    ignore_watch: ['node_modules', 'logs', 'uploads']
  }]
};
PMEOF

# Upload do arquivo PM2
scp -i "$HOSTGATOR_SSH_KEY" -P "$HOSTGATOR_SSH_PORT" \
    ecosystem.config.js \
    "$HOSTGATOR_USER@$HOSTGATOR_HOST:$HOSTGATOR_DEPLOY_PATH/"

# Iniciar com PM2
ssh -i "$HOSTGATOR_SSH_KEY" -p "$HOSTGATOR_SSH_PORT" "$HOSTGATOR_USER@$HOSTGATOR_HOST" << EOF
    cd "$HOSTGATOR_DEPLOY_PATH"
    
    # Instalar PM2 globalmente se não estiver
    if ! command -v pm2 &> /dev/null; then
        npm install -g pm2
    fi
    
    # Parar aplicação anterior se existir
    pm2 delete huios-corajosos 2>/dev/null || true
    
    # Iniciar com PM2
    pm2 start ecosystem.config.js
    
    # Salvar configuração do PM2
    pm2 save
    
    # Configurar PM2 para iniciar no boot
    pm2 startup
    
    echo "Aplicação iniciada com PM2"
EOF

print_success "PM2 configurado e aplicação iniciada"

# ============================================================================
# FASE 7: CONFIGURAÇÃO DO NGINX (Reverse Proxy)
# ============================================================================

print_header "Fase 7: Configuração do Nginx"

# Criar configuração do Nginx
cat > nginx-huios.conf << 'NGINXEOF'
server {
    listen 80;
    server_name seu_dominio.com www.seu_dominio.com;
    
    # Redirecionar HTTP para HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name seu_dominio.com www.seu_dominio.com;
    
    # Certificado SSL (configure com seu certificado)
    ssl_certificate /etc/ssl/certs/seu_dominio.com.crt;
    ssl_certificate_key /etc/ssl/private/seu_dominio.com.key;
    
    # Configurações SSL recomendadas
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json;
    gzip_min_length 1000;
    
    # Proxy para a aplicação Node.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 90;
    }
    
    # Cache estático
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
NGINXEOF

print_warning "Arquivo de configuração Nginx criado"
print_warning "Configure o Nginx manualmente ou use o painel da HostGator"

# ============================================================================
# FASE 8: VERIFICAÇÃO FINAL
# ============================================================================

print_header "Fase 8: Verificação Final"

# Verificar se a aplicação está rodando
ssh -i "$HOSTGATOR_SSH_KEY" -p "$HOSTGATOR_SSH_PORT" "$HOSTGATOR_USER@$HOSTGATOR_HOST" << EOF
    cd "$HOSTGATOR_DEPLOY_PATH"
    
    echo "Status da aplicação:"
    pm2 status
    
    echo ""
    echo "Últimas linhas do log:"
    tail -20 logs/out.log
EOF

print_success "Deploy concluído!"

# ============================================================================
# RESUMO FINAL
# ============================================================================

print_header "Resumo do Deploy"

echo -e "${GREEN}Aplicação Huios Corajosos foi deployada com sucesso!${NC}"
echo ""
echo "📍 Informações de Deploy:"
echo "   Host: $HOSTGATOR_HOST"
echo "   Caminho: $HOSTGATOR_DEPLOY_PATH"
echo "   Porta: 3000 (via Nginx)"
echo ""
echo "📋 Próximos Passos:"
echo "   1. Configure o domínio no painel da HostGator"
echo "   2. Configure o certificado SSL (Let's Encrypt recomendado)"
echo "   3. Configure o Nginx com a configuração fornecida"
echo "   4. Atualize as variáveis de ambiente no arquivo .env"
echo "   5. Configure o banco de dados MySQL"
echo ""
echo "🔗 Acessar aplicação:"
echo "   https://$HOSTGATOR_HOST"
echo ""
echo "📊 Monitorar aplicação:"
echo "   ssh -i $HOSTGATOR_SSH_KEY $HOSTGATOR_USER@$HOSTGATOR_HOST"
echo "   cd $HOSTGATOR_DEPLOY_PATH"
echo "   pm2 logs"
echo ""

# Limpar arquivo temporário
rm -f huios-corajosos-build.tar.gz ecosystem.config.js

print_success "Script de deploy finalizado!"
