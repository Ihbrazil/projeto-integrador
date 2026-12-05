# Projeto Integrador - ReactJS

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Build](https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge)](https://github.com/Ihbrazil/projeto-integrador)
[![Deploy na Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://SEU-PROJETO.vercel.app)
[![Licença](https://img.shields.io/badge/Licença-Acadêmica-blue?style=for-the-badge)](#-licença)

Aplicação Front-end desenvolvida com ReactJS e TypeScript como parte da disciplina de Projeto Integrador. O projeto tem como objetivo aplicar conceitos fundamentais do desenvolvimento web moderno, incluindo componentização, roteamento, autenticação e gerenciamento de dados.

## 🚀 Tecnologias Utilizadas
- ReactJS
- TypeScript
- React Router
- React Toastify
- Tailwind CSS
- Vite

## ✨ Funcionalidades
- Página "Fale conosco", acessível pelo rodapé. O envio de mensagens ainda não está integrado a um serviço.
- CRUD completo para gerenciamento de dados
- Autenticação de usuários
- Rotas públicas e privadas
- Controle de acesso por perfil
- Tratamento de erros de requisição com notificações toast e indicadores de carregamento
- Favoritos persistidos no navegador, máscaras de telefone e preço e confirmações de exclusão
- Componentes e serviços reutilizáveis

## 🎯 Objetivo
Desenvolver uma aplicação moderna e responsiva, aplicando boas práticas de desenvolvimento Front-end com ReactJS e TypeScript.

## 📚 Conteúdos Aplicados
- Configuração de projetos React com TypeScript
- Estilização com Tailwind CSS
- Navegação entre páginas
- Autenticação e autorização
- Consumo de APIs
- Reutilização de componentes
- Gerenciamento de estado e requisições
- Tipagem estática com TypeScript

## ⚙️ Instalação
Clone o repositório:
```bash
git clone https://github.com/Ihbrazil/projeto-integrador.git
```
Acesse a pasta do projeto:
```bash
cd projeto-integrador
```
Instale as dependências:
```bash
npm install
```

As bibliotecas utilizadas pelas funcionalidades adicionais também podem ser instaladas individualmente:
```bash
npm install react-icons @react-input/mask react-number-format react-toastify sweetalert2
```

`react-icons` e `react-toastify` já faziam parte do projeto. A máscara de telefone usa
`@react-input/mask` em vez de `react-input-mask`: a última depende de `findDOMNode`,
removido no React 19.

## Favoritos, máscaras e notificações

- **Favoritos:** clique no coração em um card e acesse `/favorites` pelo menu. Os favoritos
  ficam no `localStorage` do navegador, não na conta nem no servidor. As abas do mesmo navegador
  são sincronizadas; limpar os dados do navegador remove os favoritos. São armazenadas cópias
  dos dados dos cards: alterações ou exclusões feitas em outro dispositivo não são sincronizadas
  automaticamente. Edições e exclusões feitas neste navegador atualizam os favoritos locais.
- **Telefone:** o cadastro exige 11 dígitos e envia o telefone formatado como
  `(11) 98765-4321`, preservando o formato de texto do contrato existente.
- **Preço:** os formulários exibem, por exemplo, `R$ 1.234,56`, enquanto o React Hook Form
  mantém e envia a string numérica `1234.56`, sem símbolo ou separador de milhar, como no
  contrato existente da API. O mesmo schema Yup é usado no cadastro e na edição.
- **Notificações e confirmações:** as notificações usam o `ToastContainer` global e o helper
  compartilhado; as confirmações de exclusão e saída usam SweetAlert2.

Código completo e tipagens:
- [`CardProduct` e `CardProps`](src/components/card-product/index.tsx) e
  [`CardProps`](src/components/card-product/types.ts): card e dados dos favoritos.
- [`useFavorites`](src/hooks/use-favorites.ts): persistência e sincronização entre abas.
- [`Favorites`](src/pages/favorites/index.tsx) e [`App.tsx`](src/App.tsx): página e rota.
- [`Register`](src/pages/register/index.tsx): máscara e validação de telefone.
- [`PriceInput`](src/components/price-input/index.tsx), [`productSchema`](src/pages/form-product/schema.ts),
  [`FormProduct`](src/pages/form-product/index.tsx) e
  [`FormProductEdit`](src/pages/form-product-edit/index.tsx): máscara monetária e validação.
- [`notifications`](src/utils/notifications.ts): helper tipado para mensagens.
- [`confirmAction`](src/utils/confirm-action.ts) e
  [`CardProductAdmin`](src/components/card-product-admin/index.tsx): confirmação e exclusão.

Exemplos de uso dos helpers:
```tsx
notifications.success('Produto cadastrado com sucesso');
notifications.error('Erro ao buscar produto', { toastId: 'product-load-error' });

if (await confirmAction('Excluir Produto', 'Deseja realmente excluir este produto?')) {
  // Execute a exclusão.
}
```

## ▶️ Como Executar
Inicie o servidor de desenvolvimento:
```bash
npm run dev
```
Após a inicialização, acesse a aplicação no navegador:
```text
http://localhost:5173
```

## 🌐 Deploy
A aplicação está disponível online através da plataforma Vercel.
```text
https://projeto-integrador-five-delta.vercel.app
```

## 📂 Estrutura do Projeto
```text
src/
├── assets/         # Imagens, ícones e arquivos estáticos
├── components/     # Componentes reutilizáveis
├── pages/          # Páginas da aplicação
├── routes/         # Configuração de rotas
├── services/       # Comunicação com APIs
├── hooks/          # Hooks personalizados
├── contexts/       # Contextos globais
├── utils/          # Funções auxiliares
├── App.tsx         # Componente principal
└── main.tsx        # Ponto de entrada da aplicação
```

## 📄 Licença
Este projeto foi desenvolvido para fins acadêmicos.
