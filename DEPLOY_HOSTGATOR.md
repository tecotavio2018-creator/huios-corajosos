# 🚀 Guia de Deploy - Huios Corajosos na HostGator

Este guia fornece instruções passo a passo para fazer deploy da aplicação Huios Corajosos na HostGator.

## 📋 Pré-requisitos

- Conta HostGator com acesso SSH
- Node.js 18+ instalado no servidor
- MySQL/MariaDB disponível
- Domínio configurado
- Certificado SSL (Let's Encrypt recomendado)

## 🔧 Configuração Inicial

### 1. Preparar Credenciais SSH

```bash
# Gerar chave SSH (se não tiver)
ssh-keygen -t rsa -b 4096 -f ~/.ssh/hostgator_key

# Adicionar chave pública ao servidor HostGator
# Faça login no painel da HostGator e adicione a chave em SSH Keys
```

### 2. Atualizar Variáveis de Ambiente

Edite o arquivo `deploy-hostgator.sh` e atualize:

```bash
HOSTGATOR_USER="seu_usuario_hostgator"
HOSTGATOR_HOST="seu_dominio.com"
HOSTGATOR_SSH_KEY="$HOME/.ssh/hostgator_key"
HOSTGATOR_DEPLOY_PATH="/home/$HOSTGATOR_USER/public_html/huios-corajosos"

# Variáveis de ambiente
DATABASE_URL="mysql://usuario:senha@localhost/huios_db"
JWT_SECRET="sua_chave_jwt_segura_aqui"
STRIPE_SECRET_KEY="sk_test_sua_chave_stripe"
STRIPE_WEBHOOK_SECRET="whsec_sua_chave_webhook"
```

### 3. Executar Script de Deploy

```bash
# Dar permissão de execução
chmod +x deploy-hostgator.sh

# Executar deploy
./deploy-hostgator.sh
```

## 📊 Configuração Manual (Alternativa)

Se preferir fazer manualmente, siga estes passos:

### 1. Conectar ao Servidor

```bash
ssh -i ~/.ssh/hostgator_key seu_usuario@seu_dominio.com
```

### 2. Preparar Diretório

```bash
mkdir -p ~/public_html/huios-corajosos
cd ~/public_html/huios-corajosos
```

### 3. Clonar Repositório

```bash
git clone https://github.com/tecotavio2018-creator/huios-corajosos.git .
```

### 4. Instalar Dependências

```bash
# Instalar pnpm
npm install -g pnpm

# Instalar dependências do projeto
pnpm install --frozen-lockfile --prod
```

### 5. Compilar Aplicação

```bash
pnpm build
```

### 6. Configurar Variáveis de Ambiente

```bash
cat > .env << 'EOF'
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://usuario:senha@localhost/huios_db
JWT_SECRET=sua_chave_jwt_segura_aqui
STRIPE_SECRET_KEY=sk_test_sua_chave_stripe
STRIPE_WEBHOOK_SECRET=whsec_sua_chave_webhook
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
EOF
```

### 7. Configurar PM2

```bash
# Instalar PM2
npm install -g pm2

# Criar arquivo ecosystem.config.js
cat > ecosystem.config.js << 'EOF'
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
    autorestart: true,
    max_memory_restart: '1G'
  }]
};
EOF

# Iniciar aplicação
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 8. Configurar Nginx (Reverse Proxy)

```bash
# Criar arquivo de configuração
sudo nano /etc/nginx/sites-available/huios-corajosos

# Adicionar configuração (veja arquivo nginx-huios.conf)

# Habilitar site
sudo ln -s /etc/nginx/sites-available/huios-corajosos /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Reiniciar Nginx
sudo systemctl restart nginx
```

### 9. Configurar SSL com Let's Encrypt

```bash
# Instalar Certbot
sudo apt-get install certbot python3-certbot-nginx

# Gerar certificado
sudo certbot --nginx -d seu_dominio.com -d www.seu_dominio.com

# Renovação automática
sudo systemctl enable certbot.timer
```

### 10. Configurar Banco de Dados

```bash
# Conectar ao MySQL
mysql -u seu_usuario -p

# Criar banco de dados
CREATE DATABASE huios_db;
USE huios_db;

# Executar migrações
# (Faça isso localmente e execute no servidor)
pnpm db:push
```

## 🔍 Monitoramento

### Verificar Status da Aplicação

```bash
pm2 status
pm2 logs huios-corajosos
```

### Reiniciar Aplicação

```bash
pm2 restart huios-corajosos
```

### Parar Aplicação

```bash
pm2 stop huios-corajosos
```

## 🐛 Troubleshooting

### Aplicação não inicia

```bash
# Ver logs detalhados
pm2 logs huios-corajosos --lines 100

# Verificar variáveis de ambiente
cat .env

# Verificar permissões
ls -la
```

### Erro de conexão com banco de dados

```bash
# Verificar conexão MySQL
mysql -h localhost -u usuario -p -e "SELECT 1"

# Verificar DATABASE_URL no .env
cat .env | grep DATABASE_URL
```

### Erro de porta já em uso

```bash
# Encontrar processo usando porta 3000
lsof -i :3000

# Matar processo
kill -9 <PID>
```

### Nginx retorna erro 502

```bash
# Verificar se aplicação está rodando
pm2 status

# Verificar logs do Nginx
sudo tail -f /var/log/nginx/error.log

# Testar conexão com aplicação
curl http://localhost:3000
```

## 📈 Otimizações

### 1. Habilitar Gzip Compression

No arquivo Nginx, adicione:

```nginx
gzip on;
gzip_types text/plain text/css text/javascript application/json;
gzip_min_length 1000;
```

### 2. Cache de Arquivos Estáticos

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. Limitar Taxa de Requisições

```nginx
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;

location /api/ {
    limit_req zone=api_limit burst=20 nodelay;
    proxy_pass http://localhost:3000;
}
```

## 🔐 Segurança

### 1. Configurar Firewall

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### 2. Atualizar Sistema

```bash
sudo apt-get update
sudo apt-get upgrade
```

### 3. Proteger Arquivo .env

```bash
chmod 600 .env
```

### 4. Configurar CORS

No arquivo `server/_core/index.ts`, adicione:

```typescript
app.use(cors({
  origin: 'https://seu_dominio.com',
  credentials: true
}));
```

## 📞 Suporte

Para problemas ou dúvidas:

1. Verifique os logs: `pm2 logs`
2. Consulte a documentação: https://vite.dev/
3. Entre em contato com suporte HostGator

## 🎉 Sucesso!

Sua aplicação Huios Corajosos está rodando na HostGator!

Acesse: https://seu_dominio.com
