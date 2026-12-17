# Estoque API

API do projeto Estoque em desenvolvimento. A versão atual oferece cadastro de contas, validação de credenciais e gerenciamento de perfis de usuários.

O servidor usa TypeScript e Fastify. O Prisma conecta a API ao PostgreSQL, o Zod valida os dados recebidos e o bcryptjs gera e verifica os hashes de senha.

## Executar localmente

Pré-requisitos de desenvolvimento incluem Node.js 24, pnpm 12.29.0 e uma instância do PostgreSQL.

```sh
git clone https://github.com/joaoguisilvae-wq/Estoque-API.git
cd Estoque-API
pnpm install
```

Copie [`.env.example`](.env.example) para `.env` e configure as variáveis abaixo. Use um banco novo para a instalação inicial. Duas migrations do histórico removem e recriam a tabela de usuários durante a troca de nome.

| Variável | Uso |
| --- | --- |
| `DATABASE_URL` | URL do PostgreSQL, no formato `postgresql://USUARIO:SENHA@localhost:5432/estoque`. |
| `PORT` | Porta HTTP da aplicação. O padrão é `3000`. |

Aplique as migrations, gere o cliente do Prisma e inicie o servidor.

```sh
pnpm db:migrate --config ./prisma7.config.ts
pnpm generate --config ./prisma7.config.ts
pnpm dev
```

Com a porta padrão, acesse <http://localhost:3000/> para conferir se o servidor está respondendo.

## Rotas

| Método | Caminho | Operação |
| --- | --- | --- |
| `GET` | `/` | Verifica se o servidor está respondendo. |
| `POST` | `/auth/register` | Cadastra uma conta em `Login`. |
| `POST` | `/auth` | Valida e-mail e senha e retorna os dados da conta. |
| `GET` | `/user` | Lista os perfis cadastrados. |
| `GET` | `/user/:id` | Busca um perfil pelo ID. |
| `PUT` | `/user/:id` | Atualiza os dados de um perfil. |
| `DELETE` | `/user/:id` | Exclui um perfil. |

Para o cadastro e o login, envie um JSON com `Content-Type: application/json` e os campos `email` e `password`.

```json
{
  "email": "usuario@example.com",
  "password": "SenhaExemplo"
}
```

O cadastro grava as credenciais em `Login`. Os dados de perfil ficam em `Users`, com um ID que referencia `Login`. Para atualizar um perfil existente, envie `name` e `email`. Os campos `telefone` e `foto` são opcionais. O telefone recebe 11 dígitos e a foto recebe uma URL.

## Comandos úteis

| Comando | Uso |
| --- | --- |
| `pnpm typecheck` | Verifica os tipos do projeto. |
| `pnpm studio --config ./prisma7.config.ts` | Abre o Prisma Studio para navegar pelos dados locais. |
