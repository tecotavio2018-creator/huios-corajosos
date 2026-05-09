# 🚀 Deploy Huios Corajosos - Guia Rápido

## Opção 1: Deploy Automático (Recomendado)

```bash
# 1. Configure as credenciais no script
nano deploy-hostgator.sh

# 2. Execute o script
bash deploy-hostgator.sh
```

**O que o script faz automaticamente:**
- ✅ Instala dependências
- ✅ Compila a aplicação
- ✅ Cria diretórios no servidor
- ✅ Faz upload dos arquivos
- ✅ Configura variáveis de ambiente
- ✅ Instala dependências no servidor
- ✅ Configura PM2 para gerenciar a aplicação
- ✅ Fornece configuração Nginx

## Opção 2: Deploy Manual

Siga o guia completo em `DEPLOY_HOSTGATOR.md`

## 📋 Checklist Pré-Deploy

- [ ] Conta HostGator criada
- [ ] Acesso SSH configurado
- [ ] Domínio apontando para HostGator
- [ ] Banco de dados MySQL criado
- [ ] Chaves Stripe obtidas
- [ ] Variáveis de ambiente preparadas

## 🔑 Variáveis de Ambiente Necessárias

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://usuario:senha@localhost/huios_db
JWT_SECRET=sua_chave_jwt_segura
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
VITE_APP_ID=seu_app_id
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
OAUTH_SERVER_URL=https://api.manus.im
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=sua_chave
VITE_FRONTEND_FORGE_API_KEY=sua_chave
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
OWNER_NAME=Seu Nome
OWNER_OPEN_ID=seu_open_id
```

## 🎯 Próximos Passos Após Deploy

1. **Verificar se aplicação está rodando:**
   ```bash
   ssh seu_usuario@seu_dominio.com
   pm2 status
   ```

2. **Configurar SSL:**
   ```bash
   sudo certbot --nginx -d seu_dominio.com
   ```

3. **Configurar Nginx:**
   - Use a configuração em `nginx-huios.conf`
   - Adapte para seu domínio

4. **Testar aplicação:**
   - Acesse https://seu_dominio.com
   - Teste login com Manus OAuth
   - Teste checkout com Stripe (cartão 4242 4242 4242 4242)

## 📊 Monitoramento

```bash
# Ver status
pm2 status

# Ver logs
pm2 logs huios-corajosos

# Reiniciar
pm2 restart huios-corajosos

# Parar
pm2 stop huios-corajosos
```

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| Porta 3000 em uso | `lsof -i :3000` e `kill -9 <PID>` |
| Erro 502 Nginx | Verificar se app está rodando: `pm2 status` |
| Erro de banco de dados | Verificar `DATABASE_URL` no `.env` |
| Erro de SSL | Usar Let's Encrypt com Certbot |

## 📞 Suporte

- Documentação: https://vite.dev/
- HostGator Support: https://www.hostgator.com/support
- GitHub Issues: https://github.com/tecotavio2018-creator/huios-corajosos/issues

---

**Criado em:** 2026-05-09
**Projeto:** Huios Corajosos
**Versão:** 1.0.0
