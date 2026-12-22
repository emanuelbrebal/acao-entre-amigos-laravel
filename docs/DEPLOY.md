# Deploy da demonstração (Render + Neon, planos grátis)

## 1. Banco no Neon
1. Crie a conta em neon.tech e um projeto (região próxima da do Render).
2. Em **Connect**, copie a *connection string* (termina com `?sslmode=require`). Ela é um segredo: cole só no Render.

## 2. Serviço no Render
1. Crie a conta em render.com e conecte o GitHub.
2. **New → Web Service** → repositório `acao-entre-amigos-laravel`, branch `main`.
3. Language: **Docker**. Instance type: **Free**.
4. Em **Health Check Path**, use `/up`.
5. Em **Environment**, preencha:

| Variável | Valor |
|---|---|
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_DEMO` | `true` |
| `APP_KEY` | rode `php artisan key:generate --show` no seu computador e cole o resultado |
| `APP_URL` | a URL que o Render mostrar (`https://….onrender.com`) |
| `APP_LOCALE` | `pt_BR` |
| `LOG_CHANNEL` | `stderr` |
| `DB_CONNECTION` | `pgsql` |
| `DB_URL` | a connection string do Neon |
| `SESSION_DRIVER` | `database` |
| `SESSION_SECURE_COOKIE` | `true` |
| `CACHE_STORE` | `database` |
| `QUEUE_CONNECTION` | `sync` |

6. **Deploy**. No boot, o contêiner roda as migrações e o `demo:reset`.

## 3. Conferir (janela anônima)
- [ ] A página inicial abre em HTTPS, sem aviso de conteúdo misto.
- [ ] "Entrar como comprador" e "Entrar como instituição" entram com um clique.
- [ ] Uma compra é concluída e aparece em "Minhas cotas".

## O que esperar do plano grátis
- O serviço dorme após 15 min sem acesso; o primeiro acesso depois disso demora.
- A cada reinício os dados voltam ao estado inicial. É intencional.
- `APP_DEMO=true` apaga usuários, rifas e compras a cada boot: **nunca** use em um banco com dados reais.
