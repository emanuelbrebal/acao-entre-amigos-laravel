# 🎟️ Cravei!

Ação entre amigos digital. A instituição abre a rifa, cada pessoa escolhe numa grade os números em que aposta e o Cravei! garante que nenhum número é vendido duas vezes, mesmo quando duas pessoas clicam nele ao mesmo tempo.

![Início: "Qual número vai sair?" e o bilhete de demonstração com o 17 cravado](docs/screenshots/01-inicio-desktop.png)

> **Demonstração:** os dados são fictícios e nenhum pagamento é real. O projeto nasceu como **Ação entre amigos**, e o repositório mantém o nome antigo.

## Por quê

Rifa de papel funciona na base da folha pautada: alguém anota um nome ao lado de cada número e torce para não ter rasura. No digital, o problema muda de cara: duas pessoas podem escolher o mesmo número no mesmo segundo, e o sistema precisa decidir quem fica com ele sem vender em dobro.

Este foi o meu primeiro projeto full stack, feito no começo do estágio com Laravel, Blade e Bootstrap. A primeira versão vendia o mesmo número para as duas pessoas. Esta versão é a reescrita: Inertia + React, compra segura sob concorrência, testes e uma identidade visual própria.

## O que dá para fazer

**Como comprador**

1. Abrir a lista de rifas ativas, com foto do prêmio, preço por número, data do sorteio e quantos números ainda estão livres.
2. Entrar numa rifa e tocar nos números da grade, até 20 por compra. A grade mostra o que está livre, selecionado, vendido e o que já é seu.
3. Conferir o resumo (números e total) e confirmar a compra.
4. Ver em **Minhas cotas** os números de cada rifa e a chance de ganhar.

**Como instituição**

1. Criar uma rifa com título, prêmio, foto, preço, quantidade de números (de 1 a 1.000) e data e hora do sorteio. Os números são gerados na criação.
2. Acompanhar em **Minhas rifas** o que foi vendido e o total arrecadado (fictício).
3. Ativar ou desativar cada rifa. Só rifas ativas aparecem para os compradores.

Qualquer pessoa pode se cadastrar escolhendo um dos dois papéis.

## Telas

**Escolha de números.** Números selecionados em azul, os seus em laranja com ✓, vendidos riscados com ✕. A barra fixa mostra quantidade e total.

![Grade da rifa com quatro números selecionados e a barra de compra](docs/screenshots/06-rifa-selecao-desktop.png)

**Confirmação no celular.** O modal vira uma gaveta, com o aviso de demonstração, os números escolhidos e o total.

<img src="docs/screenshots/07-confirmar-compra-mobile.png" alt="Confirmação da compra no celular" width="320">

**Minhas rifas.** A visão da instituição, com vendidos, arrecadado e o botão de ativar ou desativar.

![Minhas rifas da instituição](docs/screenshots/10-minhas-rifas-desktop.png)

<details>
<summary>Todas as telas (desktop 1366 px e celular 390 px)</summary>

| Tela | Desktop | Celular |
|---|---|---|
| Início | [ver](docs/screenshots/01-inicio-desktop.png) | [ver](docs/screenshots/01-inicio-mobile.png) |
| Entrar | [ver](docs/screenshots/02-login-desktop.png) | [ver](docs/screenshots/02-login-mobile.png) |
| Criar conta | [ver](docs/screenshots/03-cadastro-desktop.png) | [ver](docs/screenshots/03-cadastro-mobile.png) |
| Rifas ativas | [ver](docs/screenshots/04-rifas-desktop.png) | [ver](docs/screenshots/04-rifas-mobile.png) |
| Grade de números | [ver](docs/screenshots/05-rifa-grade-desktop.png) | [ver](docs/screenshots/05-rifa-grade-mobile.png) |
| Números selecionados | [ver](docs/screenshots/06-rifa-selecao-desktop.png) | [ver](docs/screenshots/06-rifa-selecao-mobile.png) |
| Confirmar compra | [ver](docs/screenshots/07-confirmar-compra-desktop.png) | [ver](docs/screenshots/07-confirmar-compra-mobile.png) |
| Compra concluída | [ver](docs/screenshots/08-compra-concluida-desktop.png) | [ver](docs/screenshots/08-compra-concluida-mobile.png) |
| Minhas cotas | [ver](docs/screenshots/09-minhas-cotas-desktop.png) | [ver](docs/screenshots/09-minhas-cotas-mobile.png) |
| Minhas rifas | [ver](docs/screenshots/10-minhas-rifas-desktop.png) | [ver](docs/screenshots/10-minhas-rifas-mobile.png) |
| Criar rifa | [ver](docs/screenshots/11-criar-rifa-desktop.png) | [ver](docs/screenshots/11-criar-rifa-mobile.png) |

</details>

## Destaques

- **Compra segura sob concorrência.** A Action `ComprarNumeros` roda numa transação, trava as linhas pedidas com `SELECT ... FOR UPDATE` sempre em ordem crescente (o que evita deadlock entre compras que se sobrepõem) e só então confere se algum número já tem dono. Por baixo, uma chave única `(id_rifa, descricao)` impede número duplicado. A compra é tudo ou nada.
- **Teste de concorrência de verdade.** O grupo `concurrency` do Pest dispara processos PHP em paralelo contra o PostgreSQL disputando o mesmo número e só passa se exatamente uma compra vencer. Os cenários repetem até 20 vezes para pegar intermitência.
- **Autorização por Policies.** Só instituição cria rifa e só a dona ativa ou desativa a dela. O login tem limite de 5 tentativas por minuto.
- **Identidade "bilhete".** Cada rifa é um bilhete com picote e canhoto numerado. Os tokens (cores, tipografia, raios, sombras) ficam num único `@theme` do Tailwind 4, e o componente `Ticket` recorta o picote com máscara CSS.
- **Acessível por padrão.** Contraste mínimo de 4,95:1, estados da grade que não dependem só de cor (risco, ✕, ✓, anel), foco visível, alvos de toque de 44 px, `prefers-reduced-motion` respeitado e nenhuma rolagem horizontal de 360 a 1440 px.
- **Sem API separada.** Inertia entrega props tipadas direto do controller para as páginas React, sem camada REST intermediária.

## Arquitetura

```
[comprador escolhe números]  →  POST /rifas/{rifa}/comprar
                                     │
                              CompraController
                                     │
                    ComprarNumeros (Action, DB::transaction)
                      1. valida: até 20 números, sem repetidos, rifa ativa
                      2. SELECT ... FOR UPDATE nos números, em ordem crescente
                      3. algum já comprado? → erro com a lista de indisponíveis
                      4. marca comprado + comprador_id e faz commit
                                     │
              redirect → página da rifa com a grade atualizada (Inertia)
```

```
┌──────────────── Laravel 12 ────────────────┐
│  Inertia 2 + React 19 + TypeScript          │
│    resources/js/pages       telas           │
│    resources/js/components  Ticket, grade,  │
│                             modal, landing  │
│  Controllers → Actions (CriarRifa,          │
│                ComprarNumeros) → Models     │
│  Policies (RifaPolicy)                      │
│  PostgreSQL                                 │
└─────────────────────────────────────────────┘
```

Diagramas completos:

- [Banco de dados](docs/diagramas/banco-de-dados.md)
- [Atividades: criar rifa e comprar números](docs/diagramas/fluxo-de-atividades.md)

## Stack

| Camada | Tecnologia |
|---|---|
| Back-end | PHP 8.2+ e Laravel 12 |
| Front-end | Inertia 2, React 19, TypeScript, Vite e Tailwind 4 |
| Ícones e animação | lucide-react e motion |
| Banco | PostgreSQL |
| Testes | Pest (back-end, com PostgreSQL real) e Vitest + Testing Library (front-end) |
| Qualidade | Pint, ESLint, Prettier e `tsc --noEmit` |
| CI | GitHub Actions em todo pull request e em push na `main` |

## Como rodar

Requisitos: PHP 8.2+ (extensão `pdo_pgsql`), Composer, Node 20+ e PostgreSQL.

```bash
# 1. Clone e instale
git clone https://github.com/emanuelbrebal/acao-entre-amigos-laravel.git
cd acao-entre-amigos-laravel
composer install
npm install

# 2. Configure o ambiente (ajuste DB_* no .env para o seu Postgres)
cp .env.example .env
php artisan key:generate

# 3. Crie o banco `acao` no Postgres e rode migrations + seeds
php artisan migrate --seed

# 4. Suba o app (em outro terminal: npm run dev)
php artisan serve
```

### Contas de demonstração

O seed cria três usuários fictícios, todos com a senha `password`:

| Papel | E-mail |
|---|---|
| Comprador | `laraveloso@example.com` |
| Instituição | `casadaacacia@example.com` |
| Instituição | `jamboebom@example.com` |

As rifas de exemplo têm sorteio entre 18 e 40 dias depois da data em que o seed roda.

### Modo demonstração

Com `APP_DEMO=true`, os botões da página inicial entram direto na conta demo e as contas do seed não trocam nome nem e-mail. `php artisan demo:reset` **apaga usuários, rifas e compras** e recria os dados; fora do modo demo, o comando se recusa a rodar.

## Testes e CI

```bash
./vendor/bin/pest --exclude-group=concurrency   # testes rápidos (93)
./vendor/bin/pest --group=concurrency           # compras simultâneas contra o Postgres
./vendor/bin/pint --test                         # estilo PHP
npm test                                         # Vitest (grade de números, modal, landing)
npm run lint && npx tsc --noEmit                 # ESLint e tipos
```

Os testes do back-end precisam de um banco `acao_testing` no PostgreSQL. O GitHub Actions roda tudo isso, nessa ordem, em cada pull request.

## O que ainda falta

- Pagamento real (hoje a compra só reserva o número).
- Sorteio e definição do vencedor pela interface.
- Filtros e busca de rifas.
- Deploy público com as contas de demonstração.

## Da primeira versão até aqui

1. **MVC na prática:** a responsabilidade de cada camada e por que regra de banco não fica na tela. Hoje a regra de compra mora numa Action própria, testável sem HTTP.
2. **Modelagem relacional:** uma rifa tem muitos números, cada número pertence a uma rifa e pode ter um comprador.
3. **Concorrência:** o problema de duas pessoas escolherem o mesmo número ao mesmo tempo, que a primeira versão não resolvia, resolvido com transação, lock de linha em ordem fixa e chave única.
4. **Testes:** a lógica de venda ganhou testes automatizados, incluindo um que simula a disputa real.
