# 🎨 Front-Desafio - Sistema de Cursos
Interface web desenvolvida em React + TypeScript para consumo da API de gerenciamento de:
- Usuários 👤
- Cursos 📚
- Turmas 🏫
- Matrículas 📝

O projeto foi construído com foco em organização, escalabilidade e integração com backend RESTful.

---

## 🚀 Tecnologias
- React 19
- TypeScript
- Vite
- React Router DOM
- Axios
- FontAwesome

---

## 📁 Estrutura do Projeto
```
src/
├── assets/            # Imagens e recursos estáticos
├── components/        # Componentes reutilizáveis
│   ├── ModalEditarCurso
│   └── Toast
├── pages/             # Páginas da aplicação
│   ├── Home
│   ├── CadastroUsuario
│   ├── GerenciarCurso
│   ├── GerenciarTurmas
│   ├── MinhasMatriculas
│   └── PainelMatricula
├── routes/            # Configuração de rotas
├── services/          # Comunicação com API (Axios)
├── styles/            # Estilos globais
├── types/             # Tipagens TypeScript
├── App.tsx
└── main.tsx
```

## 🧠 Arquitetura do Frontend
O frontend segue uma arquitetura baseada em separação de responsabilidades, alinhada com o backend:

### 🔷 Camadas:

Pages:
- Representam telas completas da aplicação
- Responsáveis por orquestrar chamadas e renderização

Components:
- Elementos reutilizáveis
- Isolam UI e comportamento

Services:
- Responsáveis pelas chamadas HTTP via Axios
- Encapsulam acesso à API

Types:
- Tipagem centralizada para contratos com o backend

Routes:
- Controle de navegação com React Router

---

## 🔗 Integração com Backend
O frontend consome a API backend através de serviços Axios.

Endpoints utilizados:
- /usuarios
- /cursos
- /turmas
- /matriculas

---

## 📦 Instalação
```
npm install
```

## ▶️ Executando o projeto
Desenvolvimento:
```
npm run dev
```

A aplicação será iniciada em:
http://localhost:5173

Build:
```
npm run build
```

---

## 📌 Funcionalidades
✅ Cadastro de usuários
✅ Listagem e gerenciamento de cursos
✅ Criação e controle de turmas
✅ Matrícula em cursos
✅ Visualização de matrículas
✅ Interface responsiva
✅ Feedback com toasts

---

## 🎨 UI/UX
- Uso de componentes reutilizáveis
- Feedback visual com loaders e mensagens
- Layout responsivo (media queries no CSS)
- Ícones com FontAwesome

---

## 🔥 Decisões técnicas
✅ Uso do Vite para build rápido
✅ Axios centralizado para chamadas HTTP
✅ Tipagem forte com TypeScript
✅ Separação clara entre página e lógica
✅ Arquitetura inspirada em projetos reais de mercado

---

## 👨‍💻 Autor
Edson Belém de Souza Junior com formações em:
- Graduação em Design, pela PUC-RJ 
- Analise de Sistemas, pela Unicarioca
- Pós-graduação em Programação em Ambiente web 
- Pós-graduação em Segurança de Redes 

---

## 🔗 Integração com Backend
Este frontend foi desenvolvido para consumir o projeto:
👉 Back-Desafio API
Certifique-se de que o backend esteja rodando em:
http://localhost:3003
