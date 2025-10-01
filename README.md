# Full Stack Open — Backend Part 4

Este projeto é a continuação da Parte 4 do curso *Full Stack Open*, focado em **testes**, **administração de usuários** e **autenticação via token**.  

## 🧠 Objetivos desta parte

- Escrever testes automatizados (unitários e de integração) para a API.  
- Implementar rotas para criação e consulta de usuários.  
- Adicionar funcionalidade de **login** e **token JWT** (autenticação).  
- Proteger rotas sensíveis (ex: criação de recursos) para que apenas usuários autenticados possam acessá-las.

Parte 4 do curso aborda esses temas conforme descrito no material oficial: estrutura da aplicação, testes de backend, administração de usuários e autenticação por token. 

---

## 🛠️ Instalação & uso

1. Clone o repositório:

   ```bash
   git clone https://github.com/IgorBern02/fullstackopen-backend-part4.git
   cd fullstackopen-backend-part4
    ```

2. Instale dependências:

   ```bash
     npm install
    ```

3. Crie um arquivo .env na raiz com variáveis de ambiente necessárias, por exemplo:

   ```bash
   PORT=3001
   MONGODB_URI=<sua_uri_mongodb>
   SECRET=<chave_secreta_para_jwt>
    ```

4. Scripts úteis (ajuste conforme package.json do seu projeto):

   ```bash
   npm start        # inicia o servidor normalmente
   npm run dev      # (se usar nodemon) inicia em modo de desenvolvimento
   npm test         # executa os testes automatizados
    ```

📂 Estrutura esperada do projeto

A estrutura pode variar, mas normalmente você encontrará algo semelhante a:

 ```bash
├── controllers/
│   ├── users.js
│   ├── login.js
│   └── <outros controladores>
├── models/
│   ├── user.js
│   └── <outros modelos>
├── tests/
│   ├── user_api.test.js
│   ├── login_api.test.js
│   └── <outros testes>
├── utils/ (ou middleware/)
│   ├── config.js
│   ├── middleware.js
│   └── <helpers como tokenExtractor, errorHandler etc.>
├── app.js
├── index.js
├── package.json
└── .env
 ```

🔐 Rotas principais & funcionalidades esperadas

Aqui estão algumas rotas comuns nessa parte do curso (ajuste conforme seu código):

Método	Rota	Funcionalidade esperada

- POST	/api/users	Criar novo usuário (nome, username, password)
- GET	/api/users	Listar todos os usuários (sem expor senhas)
- POST	/api/login	Login de usuário → gera token JWT
- POST	/api/<recursos>	Criar recurso (ex: note, blog) — requer token válido
- GET	/api/<recursos>	Retornar recursos existentes (pode ou não requerer token)

Alguns comportamentos esperados:

- Ao criar usuário, verificar que username e password têm no mínimo 3 caracteres, e que username é único.
- Senha não é armazenada diretamente: use bcrypt para gerar um hash antes de salvar.
- No login, comparar password com o hash salvo; se correto, gerar JWT com jwt.sign(...) usando a SECRET.
- Rota de criação de recurso deve extrair o token do cabeçalho Authorization: Bearer <token>, decodificá-lo e verificar identidade do usuário.
- Middleware para lidar com erros (CastError, ValidationError, JsonWebTokenError, TokenExpiredError, etc.).
- Middleware para extrair token (tokenExtractor) e, possivelmente, usuário (userExtractor).

Referência da parte de autenticação no material oficial: 
Fullstack Open

Exemplo de testes com Supertest / Jest no material da Parte 4: 
Fullstack Open

✅ Testes

Nesta parte do curso, grande foco é escrever testes automatizados:

- Testes de integração para rotas via Supertest (fazer requisições HTTP simuladas).
- Testes para cadastrar usuários inválidos (ex: senha curta → retorno 400).
- Testes para login com credenciais corretas e incorretas.
- Testes para criação de recurso com token válido e com token inválido/ausente (deve rejeitar).
- Testes para listar usuários, verificar que senha não é retornada etc.

📖 Melhorias e extensões possíveis

Depois de implementar tudo, você pode pensar em:

- Expiração de token: definir expiresIn no jwt.sign(...) para tokens expirarem.
- Rotas protegidas adicionais (ex: edição, deleção) com checagem de permissões.
- Refresh token (token de renovação) para melhorar experiência de login.
- Deploy (Heroku, Vercel, etc.).
- Documentação da API (Swagger / OpenAPI).
- Logging mais robusto (morgan + logs de erros).
- Testes mais abrangentes e cobertura de erros extremos.
