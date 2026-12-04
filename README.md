# Diário de Treinos

Aplicação para registrar treinos de musculação e ver quanto a carga de cada exercício subiu de uma semana para outra.

Você cria uma conta, registra cada treino (data, grupo muscular, observações) e adiciona os exercícios feitos, com séries, repetições e carga em kg. A tela de evolução desenha um gráfico da carga ou do volume (séries × repetições × carga) de um exercício e mostra a primeira carga, a atual, o recorde pessoal e quanto ela subiu em porcentagem.

Trabalho final de Frameworks Web II, UNILAVRAS, 2026.

## Integrantes

- João Pedro Lopes Massote
- Luiz Ótavio Faquim de Oliveira

## Links

- Vídeo de demonstração: [inserir link do Drive ou YouTube]
- Frontend publicado: [inserir link]
- Backend publicado: [inserir link]
- Swagger UI publicado: [inserir link]/swagger-ui/index.html

## Funcionalidades

- Cadastro e login com JWT; todas as rotas de dados exigem autenticação.
- Criar, listar, editar e excluir treinos e os exercícios de cada treino.
- Diário em ordem cronológica, agrupado por mês, com busca por título, grupo muscular ou observação.
- Gráfico de evolução de carga e de volume por exercício, com destaque para o recorde pessoal.
- Botão "Gerar treinos de exemplo" que cria quatro semanas de dados para demonstrar o gráfico.
- Indicador de carregamento enquanto cada requisição está em andamento, e as mensagens de erro da API aparecem na tela.
- Funciona no computador e no celular.

## Tecnologias

No backend: Java 25, Spring Boot 3.5, Spring Data JPA, PostgreSQL, Spring Security, JWT (jjwt), Bean Validation e springdoc-openapi (Swagger UI).

No frontend: React 18, Vite, React Router 6, Axios, Material UI 6 e Recharts.

## Modelagem

```
Usuario 1 ──── N Treino 1 ──── N Exercicio
```

| Entidade | Campos | Relacionamento |
|---|---|---|
| `Usuario` | id, nome, email (único), senha (BCrypt) | possui vários `Treino` |
| `Treino` | id, titulo, dataTreino, grupoMuscular, observacoes | pertence a um `Usuario`; possui vários `Exercicio` |
| `Exercicio` | id, nome, series, repeticoes, cargaKg, observacoes | pertence a um `Treino` |

Cada usuário só enxerga e altera os próprios treinos e exercícios.

## Estrutura do projeto

```
backend/
  src/main/java/com/unilavras/diariotreinos/
    config/        configuração do OpenAPI (Swagger)
    controller/    endpoints REST (Auth, Treino, Exercicio)
    dto/           objetos de entrada e saída da API
    exception/     tratamento global de erros
    model/         entidades JPA
    repository/    interfaces Spring Data JPA
    security/      Spring Security, filtro e serviço JWT
    service/       regras de negócio
frontend/
  src/
    components/    componentes reutilizáveis (formulários, gráfico, layout)
    context/       estado global de autenticação e notificações
    pages/         Login, Cadastro, Meus treinos, Detalhe do treino, Evolução
    services/      cliente Axios e chamadas à API
    utils/         formatação de datas e números, grupos musculares
docker-compose.yml PostgreSQL para desenvolvimento
```

## Como executar localmente

### Pré-requisitos

- JDK 25 e Maven 3.9+
- Node.js 20+ e npm
- PostgreSQL 14+ (instalado na máquina ou via Docker)

### 1. Banco de dados

Com Docker:

```bash
docker compose up -d
```

Ou, com PostgreSQL instalado, crie o banco:

```sql
CREATE DATABASE diario_treinos;
```

As tabelas são criadas automaticamente pelo Hibernate na primeira execução.

### 2. Backend

```bash
cd backend
cp .env.example .env    # ajuste os valores se necessário
mvn spring-boot:run
```

O arquivo `backend/.env` é lido automaticamente pela aplicação (e ignorado pelo Git). Variáveis disponíveis:

| Variável | Padrão | Descrição |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/diario_treinos` | URL JDBC do banco |
| `DB_USERNAME` | `postgres` | usuário do banco |
| `DB_PASSWORD` | `postgres` | senha do banco |
| `JWT_SECRET` | valor de desenvolvimento | chave do token, mínimo de 32 caracteres |
| `JWT_EXPIRATION_MS` | `86400000` (24 h) | validade do token |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:3000` | origens do frontend, separadas por vírgula |
| `PORT` | `8080` | porta HTTP |

A API sobe em `http://localhost:8080` e o Swagger em `http://localhost:8080/swagger-ui/index.html`.

### 3. Frontend

```bash
cd frontend
cp .env.example .env    # só é necessário se a API não estiver em http://localhost:8080
npm install
npm run dev
```

Acesse `http://localhost:5173`, crie uma conta e use "Gerar treinos de exemplo" para ver o gráfico de evolução com dados.

## Documentação da API (Swagger)

A documentação é gerada pelo springdoc-openapi a partir das anotações nos controllers. Para testar as rotas protegidas pelo Swagger UI:

1. Execute `POST /auth/register` ou `POST /auth/login` e copie o `token` da resposta.
2. Clique em "Authorize", cole o token (sem o prefixo `Bearer`) e confirme.
3. As rotas de treinos e exercícios passam a enviar o cabeçalho `Authorization: Bearer <token>`.

### Endpoints

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/auth/register` | público | cria a conta e retorna o token |
| POST | `/auth/login` | público | autentica e retorna o token |
| GET | `/api/treinos` | JWT | lista os treinos do usuário |
| GET | `/api/treinos/{id}` | JWT | detalha um treino com seus exercícios |
| POST | `/api/treinos` | JWT | cria um treino |
| PUT | `/api/treinos/{id}` | JWT | atualiza um treino |
| DELETE | `/api/treinos/{id}` | JWT | exclui um treino e seus exercícios |
| POST | `/api/treinos/demo` | JWT | gera quatro treinos de exemplo |
| GET | `/api/treinos/{treinoId}/exercicios` | JWT | lista os exercícios de um treino |
| POST | `/api/treinos/{treinoId}/exercicios` | JWT | adiciona um exercício ao treino |
| PUT | `/api/exercicios/{id}` | JWT | atualiza um exercício |
| DELETE | `/api/exercicios/{id}` | JWT | exclui um exercício |
| GET | `/api/exercicios/nomes` | JWT | lista os nomes de exercícios já usados |
| GET | `/api/exercicios/evolucao?nome=` | JWT | histórico de carga e volume de um exercício |

Os erros sempre voltam neste formato:

```json
{ "status": 400, "error": "Erro de validação", "message": "Verifique os campos informados.", "fieldErrors": { "titulo": "O título do treino é obrigatório." } }
```

## Deploy

O backend tem um `Dockerfile` que gera a imagem com Java 25. No Render ou no Railway, crie um serviço apontando para a pasta `backend` e configure `DB_URL` (no formato `jdbc:postgresql://host:5432/banco`), `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET` e `CORS_ALLOWED_ORIGINS`, essa última com a URL do frontend publicado. O Swagger fica em `/swagger-ui/index.html`.

O frontend pode ir para a Vercel ou a Netlify: pasta `frontend`, build com `npm run build`, saída em `dist` e a variável `VITE_API_URL` com a URL do backend. O `frontend/vercel.json` manda todas as rotas para o `index.html`, então recarregar uma página interna como `/evolucao` não dá 404.
