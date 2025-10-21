# 🚀 Setup Rápido - Arena Buzz Scan API

## Instalação em 5 passos

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar banco de dados

```bash
# Copiar arquivo de ambiente
cp env.example .env

# Editar .env com suas configurações do PostgreSQL
# DATABASE_URL="postgresql://usuario:senha@localhost:5432/arena_buzz_scan?schema=public"
```

### 3. Configurar Prisma

```bash
# Gerar cliente Prisma
npm run db:generate

# Criar e executar migrations
npm run db:migrate
```

### 4. Popular banco com dados de exemplo (opcional)

```bash
npm run db:seed
```

### 5. Iniciar servidor

```bash
# Desenvolvimento
npm run dev

# Produção
npm run build && npm start
```

## ✅ Verificar se está funcionando

Acesse: http://localhost:3001/health

Deve retornar:

```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "arena-buzz-scan-api"
}
```

## 🔗 Endpoints principais

- **Health Check**: `GET /health`
- **Enviar Pesquisa**: `POST /api/survey/submit`
- **Ver Estatísticas**: `GET /api/survey/stats`
- **Ver Respostas**: `GET /api/survey/responses`

## 🛠️ Comandos úteis

```bash
# Ver banco de dados no navegador
npm run db:studio

# Resetar banco de dados
npx prisma migrate reset

# Ver logs do Prisma
npx prisma db push --preview-feature
```
