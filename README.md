# Minha To-Do

Lista de tarefas feita em React. As tarefas são salvas no Back4App, então continuam disponíveis depois de recarregar a página.

## Funcionalidades

- Listar tarefas (GET)
- Adicionar tarefa (POST)
- Marcar e desmarcar tarefa como concluída (PUT)
- Excluir tarefa (DELETE)

## Como rodar

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/SEU_USUARIO/minha-todo.git
   cd minha-todo
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Copie o arquivo `.env.example` para `.env` e preencha com as chaves do seu app no Back4App:

   ```
   VITE_APP_ID=seu_application_id
   VITE_REST_KEY=sua_rest_api_key
   ```

4. Rode o projeto:

   ```bash
   npm run dev
   ```

## Site publicado

https://trabalho-prog-web-murex.vercel.app
