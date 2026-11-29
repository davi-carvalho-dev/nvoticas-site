# Nv Óticas

Site institucional da **Nv Óticas** (*Clássico · Contemporâneo · Brasileiro*)

> Projeto em desenvolvimento.



## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | HTML, CSS, JavaScript, Tailwind |
| Backend | Python 3.15, FastAPI, Uvicorn |
| Validação e configuração | Pydantic, pydantic-settings |
| Banco de dados | PostgreSQL 18, SQLAlchemy 2, psycopg 3 |
| Ambiente | Docker, venv |

## Estrutura

```
nvoticas-site/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── config.py       # lê as variáveis do .env
│   │   │   └── database.py     # engine, sessão e Base
│   │   ├── models/
│   │   │   └── contato.py      # modelo da tabela contatos
│   │   ├── routes/
│   │   │   └── contato.py      # POST /api/contato
│   │   ├── schemas/
│   │   │   └── contato.py      # validação do formulário
│   │   ├── services/           # reservado para serviços, como e-mail
│   │   └── main.py             # cria o app e serve o frontend
│   └── requirements.txt
│
├── frontend/
│   ├── css/               # Folhas de estilo por página (main, home, contato, etc.)
│   ├── img/               # Logotipos e favicon
│   ├── js/                # Scripts de interação (contato.js) e métricas (tracking.js)
│   ├── pages/             # Páginas internas (contato, informacoes, lentes)
│   ├── videos/            # Mídia da seção hero
│   ├── index.html         # Página principal
│   └── package.json       # Dependências de build (Tailwind CSS)
│
└── README.md
```

## Como rodar

### Pré-requisitos

- Python 3.15
- Docker Desktop
- Git

Os comandos abaixo são para macOS ou Linux.

### 1. Clonar o repositório

Clone o projeto e entre na pasta `nvoticas-site`.

### 2. Subir o PostgreSQL

Troque `SENHA_ADMIN` por uma senha sua.

```bash
docker run --name nvoticas-db \
  -e POSTGRES_PASSWORD=SENHA_ADMIN \
  -p 127.0.0.1:5433:5432 \
  -v nvoticas-dados:/var/lib/postgresql \
  -d postgres:18
```

A porta usada no computador é a `5433`, para não conflitar com um PostgreSQL já instalado na `5432`.

### 3. Criar o usuário, o banco e a tabela

Entre no PostgreSQL:

```bash
docker exec -it nvoticas-db psql -U postgres
```

Execute, na ordem:

```sql
CREATE ROLE nvoticas_app WITH LOGIN;
```

```
\password nvoticas_app
```

```sql
CREATE DATABASE nvoticas;
```

```
\c nvoticas
```

```sql
CREATE TABLE contatos (
    id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome          VARCHAR(100) NOT NULL,
    telefone      VARCHAR(20)  NOT NULL,
    email         VARCHAR(254),
    assunto       VARCHAR(50)  NOT NULL,
    mensagem      TEXT         NOT NULL CHECK (char_length(mensagem) <= 2000),
    consentimento BOOLEAN      NOT NULL CHECK (consentimento = TRUE),
    criado_em     TIMESTAMPTZ  NOT NULL DEFAULT now()
);

GRANT INSERT ON contatos TO nvoticas_app;
GRANT SELECT (id, criado_em) ON contatos TO nvoticas_app;
```

Saia com `\q`.

### 4. Preparar o ambiente Python

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
```

### 5. Configurar o `.env`

Crie o arquivo `backend/.env`, usando a senha definida para o `nvoticas_app`:

```
DATABASE_URL=postgresql+psycopg://nvoticas_app:SENHA_DO_APP@127.0.0.1:5433/nvoticas
```

Se a senha tiver caracteres especiais, eles precisam ser codificados na URL. O `.env` **não deve ser enviado ao Git**.

### 6. Iniciar o servidor

Dentro de `backend`, com o ambiente ativo:

```bash
python3 -m uvicorn app.main:app --reload
```

| Endereço | Conteúdo |
|---|---|
| http://127.0.0.1:8000 | Site |
| http://127.0.0.1:8000/pages/contato.html | Página de contato |
| http://127.0.0.1:8000/docs | Documentação interativa da API |

## API

### `POST /api/contato`

Recebe os dados como formulário (`application/x-www-form-urlencoded`).

| Campo | Obrigatório | Regra |
|---|---|---|
| `nome` | sim | 2 a 100 caracteres |
| `telefone` | sim | 10 a 20 caracteres |
| `email` | não | formato de e-mail válido |
| `assunto` | sim | `orcamento`, `armacoes`, `lentes` ou `outro` |
| `mensagem` | sim | 1 a 2000 caracteres |
| `consentimento` | sim | precisa ser verdadeiro |

| Resposta | Significado |
|---|---|
| `201` | Contato gravado |
| `422` | Algum dado não passou na validação |
| `500` | Erro ao gravar no banco |

Exemplo com dados fictícios:

```bash
curl -X POST http://127.0.0.1:8000/api/contato \
  -d "nome=Teste" \
  -d "telefone=21999999999" \
  -d "email=teste@exemplo.com" \
  -d "assunto=lentes" \
  -d "mensagem=Quero um orcamento" \
  -d "consentimento=true"
```

## Segurança e privacidade

- A aplicação usa um usuário próprio no banco, sem privilégios de administrador.
- Esse usuário insere contatos e lê apenas `id` e `criado_em`.
- Os parâmetros SQL são ocultados nos logs do SQLAlchemy.
- A senha do banco fica no `.env`, fora do código.
- Use somente dados fictícios em testes, prints e exemplos.

## Uso no dia a dia

```bash
docker start nvoticas-db   # liga o banco
docker stop nvoticas-db    # desliga o banco
```

Consultar os contatos como administrador:

```bash
docker exec -it nvoticas-db psql -U postgres -d nvoticas -c "SELECT * FROM contatos;"
```

## Autor

<p align="center">
  Desenvolvido por <a href="https://github.com/davi-carvalho-dev">Davi Carvalho</a>.
</p>
