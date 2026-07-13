# 🚀 Foodiary API

> Backend serverless que transforma uma foto ou um áudio da sua refeição em dados nutricionais completos, usando IA generativa.

![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=awslambda&logoColor=white)
![Serverless Framework](https://img.shields.io/badge/Serverless-Framework-FD5750?logo=serverless&logoColor=white)
![DynamoDB](https://img.shields.io/badge/DynamoDB-Single--Table-4053D6?logo=amazondynamodb&logoColor=white)
![Cognito](https://img.shields.io/badge/Auth-Cognito-DD344C?logo=amazoncognito&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google-Gemini%20AI-8E75B2?logo=googlegemini&logoColor=white)
![Zod](https://img.shields.io/badge/Validation-Zod-3E67B1)

---

## 💡 O Projeto e Problema Solucionado

O **Foodiary** é a API que sustenta um aplicativo mobile (iOS/Android) de registro nutricional. O grande diferencial de produto é eliminar o atrito do registro manual de refeições: o usuário simplesmente **tira uma foto do prato ou grava um áudio narrando o que comeu**, e a API se encarrega de identificar os alimentos, estimar quantidades e calcular calorias e macronutrientes automaticamente via IA generativa (Google Gemini).

Além do núcleo de IA, a API resolve o ciclo completo de uma jornada de saúde: cadastro com cálculo automático de metas calóricas (baseado em TMB, nível de atividade física e objetivo — emagrecer, manter ou ganhar peso), autenticação segura, edição de perfil/metas e histórico de refeições filtrável por dia. Tudo isso rodando em uma arquitetura 100% serverless, otimizada para custo (pay-per-use) e escalabilidade automática — sem servidores para gerenciar.

---

## 🏗️ Arquitetura e System Design

O projeto segue princípios de **Clean Architecture**, com separação estrita de responsabilidades em camadas e injeção de dependências manual via decorators (`@Injectable`) e um `Registry` central — sem *frameworks* pesados de DI.

```
src/
├── application/     # Regras de negócio (framework-agnostic)
│   ├── controllers/ # Orquestram request → usecase → response
│   ├── usecases/    # Casos de uso (a lógica de negócio em si)
│   ├── entities/     # Account, Profile, Goal, Meal
│   ├── schemas/      # Validação de entrada com Zod
│   ├── queries/      # Leituras otimizadas (CQRS-like)
│   ├── events/       # Handlers de eventos (S3)
│   └── queues/       # Handlers de fila (SQS)
├── infra/           # Implementações concretas
│   ├── database/dynamodb/  # Repositories + Unit of Work (tabela única)
│   ├── gateways/            # Cognito, S3 (upload), SQS
│   └── ai/gateways/         # Integração com Gemini (Google GenAI)
├── kernel/          # DI Container, decorators (@Injectable, @Schema)
├── main/            # Adapters que traduzem eventos AWS Lambda ↔ Controllers
└── shared/          # Config, utils e tipos compartilhados
```

**Decisões de design relevantes:**
- **Serverless-first (AWS Lambda + API Gateway HTTP API)**: cada endpoint é uma função independente, empacotada individualmente via esbuild — cold starts mínimos e billing por invocação.
- **DynamoDB Single-Table Design**: uma única tabela (`MainTable`) com chave composta `PK/SK` e um GSI (`GSI1`), reduzindo custos e latência de acesso.
- **Autenticação delegada ao Amazon Cognito**, com *triggers* customizados (`PreSignUp` para auto-confirmação de e-mail, `PreTokenGeneration` para injetar o `internalId` no JWT).
- **Processamento assíncrono e resiliente de refeições**: upload via *presigned POST* direto no S3 → evento `S3:ObjectCreated` → SQS → Lambda consumidor com IA → *Dead Letter Queue* com alarme via SNS em caso de falha após múltiplas tentativas.
- **Distribuição de mídia via CloudFront (CDN)** na frente do bucket S3, com acesso privado via Origin Access Control.

### Fluxo: Cadastro (Sign Up)

```
Usuário → POST /auth/signup → API Gateway → Lambda (signup)
                                                 ├─→ DynamoDB (Account/Profile/Goal)
                                                 └─→ Cognito ─(trigger)→ PreSignUp (auto-confirma e-mail)
Usuário ← { accessToken, refreshToken } ←────────┘
```

### Fluxo: Criação e processamento de uma refeição (IA)

```
Usuário → POST /meals → Lambda (createMeal) → DynamoDB (status: UPLOADING)
                                             └→ S3 (presigned POST)
Usuário ← { mealId, uploadSignature } ←──────┘

Usuário → PUT (upload direto pro S3 com o presigned POST)
                     │
                     ▼ (S3:ObjectCreated)
           Lambda (onMealFileUploaded) → DynamoDB (status: QUEUED) → SQS (meals-queue)
                     │
                     ▼
           Lambda (processMeal) → status: PROCESSING
                     │
                     ▼
           Gemini AI (analisa foto/áudio) → nome, ícone e macros da refeição
                     │
                     ▼
           DynamoDB (status: SUCCESS | FAILED após 2 tentativas)
                     │
                     ▼ (em caso de falha nas retentativas)
           SQS DLQ → CloudWatch Alarm → SNS → e-mail de alerta
```

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos
- Node.js 20.x
- pnpm `10.33.0`
- Conta AWS configurada localmente (`aws configure`) com permissões para criar os recursos (Lambda, DynamoDB, Cognito, S3, SQS, CloudFront, SNS)
- Chave de API do [Google Gemini](https://ai.google.dev/)

### Passo a passo

```bash
# 1. Clone o repositório
git clone <repo-url>
cd foodiary-api

# 2. Instale as dependências
pnpm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env e preencha:
# DQL_ALARM_EMAIL=seu-email-de-alerta@exemplo.com
# GEMINI_API_KEY=sua-chave-da-api-gemini

# 4. Valide os tipos
pnpm typecheck

# 5. Deploy na AWS (cria toda a infraestrutura: Cognito, DynamoDB, S3, SQS, etc.)
npx serverless deploy --stage dev

# Alternativa: modo de desenvolvimento com túnel local ↔ Lambda
npx serverless dev
```

> ⚠️ Este projeto não roda com um "servidor local" tradicional — toda a infraestrutura (banco, fila, autenticação e storage) é provisionada na AWS pelo próprio Serverless Framework a partir dos arquivos em `sls/`.

---

## 🔌 Principais Endpoints (API Reference)

Todas as rotas privadas exigem o header `Authorization: Bearer <accessToken>` (validado via **Cognito JWT Authorizer**).

| Método | Rota | Auth | Descrição |
|---|---|---|---|
| `POST` | `/auth/signup` | Pública | Cria conta, perfil e metas nutricionais calculadas automaticamente |
| `POST` | `/auth/signin` | Pública | Autentica e retorna tokens |
| `POST` | `/auth/refresh-token` | Pública | Renova o `accessToken` |
| `POST` | `/auth/forgot-password` | Pública | Dispara código de recuperação de senha por e-mail |
| `POST` | `/auth/forgot-password/confirm` | Pública | Confirma o código e define nova senha |
| `GET` | `/me` | Privada | Retorna perfil e metas do usuário autenticado |
| `PUT` | `/profiles` | Privada | Atualiza dados do perfil |
| `PUT` | `/goals` | Privada | Atualiza metas de calorias/macros |
| `POST` | `/meals` | Privada | Inicia o registro de uma refeição (gera URL assinada para upload) |
| `GET` | `/meals/{mealId}` | Privada | Busca uma refeição específica (com status de processamento da IA) |
| `GET` | `/meals?date=` | Privada | Lista refeições de um dia específico |

<details>
<summary><code>POST /auth/signup</code> — Request / Response</summary>

**Request**
```json
{
  "account": {
    "email": "usuario@exemplo.com",
    "password": "senhaSegura123"
  },
  "profile": {
    "name": "João Silva",
    "gender": "MALE",
    "birthDate": "1995-04-20",
    "weight": 78,
    "height": 178,
    "activityLevel": 2,
    "goal": 1
  }
}
```

**Response** `201 Created`
```json
{
  "accessToken": "eyJraWQiOi...",
  "refreshToken": "eyJjdHkiOi..."
}
```
</details>

<details>
<summary><code>POST /auth/signin</code> — Request / Response</summary>

**Request**
```json
{
  "email": "usuario@exemplo.com",
  "password": "senhaSegura123"
}
```

**Response** `200 OK`
```json
{
  "accessToken": "eyJraWQiOi...",
  "refreshToken": "eyJjdHkiOi..."
}
```
</details>

<details>
<summary><code>GET /me</code> — Response</summary>

**Response** `200 OK`
```json
{
  "profile": {
    "accountId": "2k3...",
    "name": "João Silva",
    "gender": "MALE",
    "birthDate": "1995-04-20T00:00:00.000Z",
    "height": 178,
    "weight": 78,
    "activityLevel": 2,
    "goal": 1
  },
  "goal": {
    "id": "2k3...",
    "calories": 2450,
    "carbohydrates": 260,
    "fats": 78,
    "proteins": 156
  }
}
```
</details>

<details>
<summary><code>PUT /goals</code> — Request</summary>

**Request**
```json
{
  "goal": {
    "calories": 2200,
    "carbohydrates": 240,
    "fats": 70,
    "proteins": 150
  }
}
```

**Response** `204 No Content`
</details>

<details>
<summary><code>POST /meals</code> — Request / Response</summary>

Cria a refeição (status `UPLOADING`) e retorna uma assinatura de upload direto para o S3 (presigned POST). Aceita imagem (`image/jpeg`) ou áudio (`audio/m4a`) de até 10MB.

**Request**
```json
{
  "file": {
    "size": 245678,
    "type": "image/jpeg"
  }
}
```

**Response** `200 OK`
```json
{
  "mealId": "2k3f9XeYb...",
  "uploadSignature": "eyJ1cmwiOiJ..." 
}
```
> `uploadSignature` é um payload em base64 contendo a URL e os campos (`fields`) necessários para o upload via `multipart/form-data` diretamente ao bucket S3.
</details>

<details>
<summary><code>GET /meals/{mealId}</code> — Response</summary>

**Response** `200 OK`
```json
{
  "meal": {
    "id": "2k3f9XeYb...",
    "accountId": "2k3...",
    "status": "SUCCESS",
    "inputType": "PICTURE",
    "name": "Arroz, feijão e frango grelhado",
    "icon": "🍗",
    "foods": [
      {
        "name": "Peito de frango grelhado",
        "quantity": "150g",
        "calories": 247,
        "proteins": 46,
        "carbohydrates": 0,
        "fats": 5
      }
    ],
    "attempts": 1,
    "createdAt": "2026-07-13T12:00:00.000Z"
  }
}
```
> `status` transita entre `UPLOADING → QUEUED → PROCESSING → SUCCESS | FAILED`, refletindo o pipeline assíncrono de IA.
</details>

<details>
<summary><code>GET /meals?date=2026-07-13</code> — Response</summary>

Retorna apenas as refeições já processadas com sucesso (`status: SUCCESS`) no dia informado.

**Response** `200 OK`
```json
{
  "meals": [
    {
      "id": "2k3f9XeYb...",
      "name": "Arroz, feijão e frango grelhado",
      "icon": "🍗",
      "foods": [
        {
          "name": "Peito de frango grelhado",
          "quantity": "150g",
          "calories": 247,
          "proteins": 46,
          "carbohydrates": 0,
          "fats": 5
        }
      ],
      "inputFileUrl": "https://cdn.foodiary.com/2k3.../meal.jpeg",
      "createdAt": "2026-07-13T12:00:00.000Z"
    }
  ]
}
```
</details>
