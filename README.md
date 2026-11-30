# 🎟️ Ação entre Amigos

> Plataforma full stack para rifas digitais: o organizador cria a rifa, o comprador escolhe números numa grade e reserva. **A compra é de demonstração: nenhum pagamento é real.**

Este foi o meu primeiro grande projeto full stack, feito no começo do estágio para sair da teoria e aplicar PHP, Laravel e MVC num produto de verdade. Hoje ele está sendo modernizado como projeto de portfólio, e este README descreve o que existe agora.

## O que funciona

- Cadastro e login, com limite de tentativas no login.
- Listagem de rifas ativas e página da rifa com grade de números (livre, selecionado, vendido e seu).
- Compra de até 20 números por vez, tudo ou nada, segura contra duas pessoas comprando o mesmo número.
- Minhas cotas: os números que o comprador reservou.
- Para o organizador: criar rifa (os números são gerados na criação), listar Minhas rifas, ativar e desativar.
- Autorização por Policies: só organizador cria rifa e só o dono ativa ou desativa a dele.

## Stack

- **Back-end:** PHP 8.2+ e Laravel 12.
- **Front-end:** Inertia 2, React 19, TypeScript, Vite e Tailwind 4.
- **Banco:** PostgreSQL.
- **Testes:** Pest, com um banco PostgreSQL de teste e CI no GitHub Actions.

## A compra sob concorrência

A Action `ComprarNumeros` roda numa transação. Ela trava as linhas pedidas com `SELECT ... FOR UPDATE`, sempre em ordem crescente de número, e só então confere se algum já foi comprado. Quem chega depois espera o commit do primeiro e recebe o erro de número indisponível. A ordem fixa evita deadlock entre compras que se sobrepõem. Existe um teste de concorrência que dispara compras em paralelo e confere que exatamente uma vence.

## Diagramas

- [Diagrama do banco de dados](docs/diagramas/banco-de-dados.md)
- [Diagramas de atividades: criar rifa e comprar números](docs/diagramas/fluxo-de-atividades.md)

## Como rodar

Requisitos: PHP 8.2+ (extensão `pdo_pgsql`), Composer, Node 20+ e PostgreSQL.

```bash
# 1. Clone o repositório
git clone https://github.com/emanuelbrebal/acao-entre-amigos-laravel.git
cd acao-entre-amigos-laravel

# 2. Instale as dependências
composer install
npm install

# 3. Configure o ambiente (ajuste DB_* no .env para o seu Postgres)
cp .env.example .env
php artisan key:generate

# 4. Crie o banco `acao` no Postgres e rode migrations + seeds
php artisan migrate --seed

# 5. Inicie o servidor (em outro terminal: npm run dev)
php artisan serve
```

## Testes

```bash
php artisan test
```

Os testes usam PostgreSQL de verdade. A suíte inclui o teste de concorrência da compra.

## Telas

As imagens ficam em `docs/screenshots/`, geradas com o app rodando localmente e dados de demonstração. As miniaturas só renderizam aqui depois do merge na branch padrão.

| Tela | Desktop | Celular |
|---|---|---|
| Início | [ver](docs/screenshots/01-inicio-desktop.png) | [ver](docs/screenshots/01-inicio-mobile.png) |
| Login | [ver](docs/screenshots/02-login-desktop.png) | [ver](docs/screenshots/02-login-mobile.png) |
| Cadastro | [ver](docs/screenshots/03-cadastro-desktop.png) | [ver](docs/screenshots/03-cadastro-mobile.png) |
| Rifas ativas | [ver](docs/screenshots/04-rifas-desktop.png) | [ver](docs/screenshots/04-rifas-mobile.png) |
| Grade de números | [ver](docs/screenshots/05-rifa-grade-desktop.png) | [ver](docs/screenshots/05-rifa-grade-mobile.png) |
| Números selecionados | [ver](docs/screenshots/06-rifa-selecao-desktop.png) | [ver](docs/screenshots/06-rifa-selecao-mobile.png) |
| Confirmar compra | [ver](docs/screenshots/07-confirmar-compra-desktop.png) | [ver](docs/screenshots/07-confirmar-compra-mobile.png) |
| Compra concluída | [ver](docs/screenshots/08-compra-concluida-desktop.png) | [ver](docs/screenshots/08-compra-concluida-mobile.png) |
| Minhas cotas | [ver](docs/screenshots/09-minhas-cotas-desktop.png) | [ver](docs/screenshots/09-minhas-cotas-mobile.png) |
| Minhas rifas | [ver](docs/screenshots/10-minhas-rifas-desktop.png) | [ver](docs/screenshots/10-minhas-rifas-mobile.png) |
| Criar rifa | [ver](docs/screenshots/11-criar-rifa-desktop.png) | [ver](docs/screenshots/11-criar-rifa-mobile.png) |

## O que ainda falta

- Pagamento real (hoje a compra só reserva o número).
- Sorteio e definição do vencedor pela interface (a coluna existe no banco).
- Filtros e busca de rifas.
- Fila para processar reservas em segundo plano, se o volume pedir.

## Aprendizados do projeto

1. **MVC na prática:** responsabilidade de cada camada e por que não misturar regra de banco na tela.
2. **Modelagem relacional:** uma rifa tem muitos números, cada número pertence a uma rifa e pode ter um comprador.
3. **Concorrência:** o problema de duas pessoas escolherem o número 50 ao mesmo tempo, resolvido com transação e lock de linha.
4. **Testes:** a lógica de venda ganhou testes automatizados para nunca quebrar sem aviso.
