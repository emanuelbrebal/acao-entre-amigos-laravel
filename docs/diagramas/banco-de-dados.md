# Ação entre Amigos: diagrama do banco de dados

> Se o GitHub não renderizar o diagrama, use a versão em PNG: [imagem 1](img/banco-de-dados-1.png).


O diagrama abaixo mostra as tabelas, chaves (PK, FK, UK) e relações 1:N.

Gerado a partir do schema real: todas as migrations rodadas num PostgreSQL 16 limpo, na branch `docs/readme-screenshots`. As tabelas `cache`, `jobs`, `sessions` e `migrations` do Laravel ficam de fora.

```mermaid
erDiagram
    numero {
        bigint id PK
        bigint descricao
        bool comprado
        bigint comprador_id FK
        bigint id_rifa FK
        timestamp created_at
        timestamp updated_at
    }
    rifa {
        bigint id PK
        varchar titulo_rifa
        varchar preco_numeros
        varchar premiacao
        date data_sorteio
        int qtd_num
        varchar imagem
        bigint id_usuario_vencedor FK
        bigint organizador_id FK
        timestamp created_at
        timestamp updated_at
        bool ativado
        time hora_sorteio
    }
    users {
        bigint id PK
        varchar name
        varchar email UK
        timestamp email_verified_at
        varchar password
        varchar role
        varchar remember_token
        timestamp created_at
        timestamp updated_at
    }
    users ||--o{ numero : "comprador_id"
    rifa ||--o{ numero : "id_rifa"
    users ||--o{ rifa : "id_usuario_vencedor"
    users ||--o{ rifa : "organizador_id"
```

## Como ler

- **users** guarda quem compra e quem organiza, separados pela coluna `role`.
- **rifa** pertence a um organizador (`organizador_id`) e pode apontar para um vencedor (`id_usuario_vencedor`).
- **numero** é criado junto com a rifa (de 1 a `qtd_num`). A restrição única `(id_rifa, descricao)` impede número repetido na mesma rifa. É essa estrutura que permite travar a linha com `SELECT ... FOR UPDATE` na compra.
- `comprado` e `comprador_id` mudam juntos, dentro de uma transação.
