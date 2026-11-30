# Ação entre Amigos: diagramas de atividades

> Se o GitHub não renderizar o diagrama, use a versão em PNG: [imagem 1](img/fluxo-de-atividades-1.png) · [imagem 2](img/fluxo-de-atividades-2.png).


Os dois fluxos abaixo seguem o código atual: rotas em `routes/web.php`, Policies, as Actions `CriarRifa` e `ComprarNumeros` e o `CompraController`. A compra é de demonstração e nenhum pagamento é real.

## 1. Organizador cria e publica uma rifa

```mermaid
flowchart TD
    subgraph ORG[Organizador]
        A([Início]) --> B[Entra em /login]
        B --> C[Abre /rifas/criar]
        C --> D[Preenche título, prêmio, preço, quantidade de números, data e hora do sorteio]
        D --> E[Envia o formulário]
    end
    subgraph SRV[Servidor]
        E --> F{Papel é organizador?}
        F -- não --> G[Policy nega: 403]
        F -- sim --> H{Dados válidos?}
        H -- não --> I[Volta ao formulário com erros]
        H -- sim --> J[Transação: cria a rifa]
        J --> K[Gera os números de 1 a qtd_num]
        K --> L[Rifa pronta, listada em Minhas rifas]
    end
    I --> D
    subgraph ORG2[Organizador]
        L --> M{Quer vender agora?}
        M -- sim --> N[Ativa a rifa]
        M -- não --> O[Deixa desativada]
        N --> P([Rifa aparece em /rifas])
        O --> Q([Fim])
    end
    P --> Q
```

## 2. Comprador reserva números

```mermaid
flowchart TD
    subgraph COM[Comprador]
        A([Início]) --> B[Abre /rifas e escolhe uma rifa ativa]
        B --> C[Vê a grade de números livres e comprados]
        C --> D[Seleciona até 20 números]
        D --> E{Está logado?}
        E -- não --> F[Entra ou se cadastra] --> D
        E -- sim --> G[Confirma a compra, com o aviso de demonstração]
    end
    subgraph SRV[Servidor: Action ComprarNumeros, dentro de uma transação]
        G --> H{Seleção válida?}
        H -- não --> X1[Erro: seleção inválida]
        H -- sim --> I{Rifa existe e está ativa?}
        I -- não --> X2[Erro: rifa indisponível]
        I -- sim --> J{Todos os números existem na rifa?}
        J -- não --> X3[Erro: número inexistente]
        J -- sim --> K[Trava as linhas com SELECT FOR UPDATE, em ordem crescente]
        K --> L{Algum número já foi comprado?}
        L -- sim --> X4[Erro: números indisponíveis]
        L -- não --> M[Marca comprado e grava o comprador]
        M --> N[Commit]
    end
    subgraph RES[Resposta]
        X1 --> R1[Volta com a mensagem de erro]
        X2 --> R1
        X3 --> R1
        X4 --> R2[Volta com a mensagem e a lista de números indisponíveis]
        N --> R3[Volta com a mensagem de sucesso]
    end
    R2 --> C
    R1 --> C
    R3 --> S[Números aparecem em Minhas cotas]
    S --> T([Fim])
```

**Duas pessoas no mesmo número:** as duas requisições tentam travar a mesma linha. A segunda espera o commit da primeira, enxerga `comprado = true` e recebe o erro de número indisponível. Como o lock é sempre feito em ordem crescente de número, compras com conjuntos que se sobrepõem não geram deadlock.
