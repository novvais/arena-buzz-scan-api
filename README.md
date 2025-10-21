# Arena Buzz Scan API

API backend para o sistema de pesquisa de satisfação da Arena BRB.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **TypeScript** - Linguagem de programação
- **Express** - Framework web
- **PostgreSQL** - Banco de dados
- **Prisma** - ORM para TypeScript
- **Zod** - Validação de dados

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- PostgreSQL (versão 12 ou superior)
- npm ou yarn

## 🛠️ Instalação

1. **Clone o repositório e navegue para a pasta da API:**

   ```bash
   cd arena-buzz-scan-api
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**

   ```bash
   cp env.example .env
   ```

   Edite o arquivo `.env` com suas configurações:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/arena_buzz_scan?schema=public"
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

4. **Configure o banco de dados:**

   ```bash
   # Gerar o cliente Prisma
   npm run db:generate

   # Executar migrations
   npm run db:migrate
   ```

5. **Inicie o servidor:**

   ```bash
   # Desenvolvimento
   npm run dev

   # Produção
   npm run build
   npm start
   ```

## 📊 Endpoints da API

### Health Check

- **GET** `/health` - Verificar status da API

### Pesquisa

- **POST** `/api/survey/submit` - Enviar resposta da pesquisa
- **GET** `/api/survey/questions` - Obter perguntas disponíveis
- **GET** `/api/survey/responses` - Obter todas as respostas (admin)
- **GET** `/api/survey/stats` - Obter estatísticas da pesquisa

## 📝 Exemplo de Uso

### Enviar Resposta da Pesquisa

```bash
curl -X POST http://localhost:3001/api/survey/submit \
  -H "Content-Type: application/json" \
  -d '{
    "personalInfo": {
      "name": "João Silva",
      "email": "joao@email.com",
      "phone": "(11) 99999-9999"
    },
    "category": "pool",
    "question": "Qual destes fatores mais te motivou a participar desta ativação?",
    "answer": "prize"
  }'
```

### Obter Estatísticas

```bash
curl http://localhost:3001/api/survey/stats
```

## 🗄️ Estrutura do Banco de Dados

### Tabela: survey_responses

- `id` - ID único (CUID)
- `createdAt` - Data de criação
- `updatedAt` - Data de atualização
- `name` - Nome do usuário
- `email` - Email do usuário
- `phone` - Telefone do usuário
- `category` - Categoria da pesquisa (pool, zipline, wifi, play)
- `question` - Pergunta respondida
- `answer` - Resposta fornecida

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia servidor em modo desenvolvimento
- `npm run build` - Compila TypeScript para JavaScript
- `npm start` - Inicia servidor em modo produção
- `npm run db:generate` - Gera cliente Prisma
- `npm run db:push` - Sincroniza schema com banco
- `npm run db:migrate` - Executa migrations
- `npm run db:studio` - Abre Prisma Studio

## 🌐 CORS

A API está configurada para aceitar requisições do frontend em `http://localhost:5173` por padrão. Para alterar, modifique a variável `FRONTEND_URL` no arquivo `.env`.

## 📈 Monitoramento

- Health check disponível em `/health`
- Logs detalhados em modo desenvolvimento
- Tratamento de erros padronizado
