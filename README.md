# TaskFlow — Gerenciador de Tarefas Pessoais

## 📌 Sobre o projeto

O **TaskFlow** é uma aplicação web desenvolvida com o objetivo de auxiliar usuários no gerenciamento e na organização de suas tarefas pessoais. A plataforma permitirá que os usuários cadastrem suas contas, façam login, criem tarefas, definam prioridades, acompanhem o andamento das atividades e organizem tarefas maiores por meio de subtarefas.

O projeto será desenvolvido utilizando tecnologias modernas de desenvolvimento web e contará com uma arquitetura híbrida de persistência de dados, combinando um banco de dados relacional e um banco de dados não relacional.

## 🎯 Objetivo

Desenvolver uma aplicação web intuitiva e funcional para gerenciamento de tarefas pessoais, permitindo que os usuários organizem suas atividades, estabeleçam prioridades, acompanhem seu progresso e dividam tarefas complexas em atividades menores.

## ✨ Funcionalidades

- Cadastro de usuários;
- Login e autenticação;
- Cadastro de tarefas;
- Definição de prioridades;
- Organização e gerenciamento de tarefas;
- Edição e exclusão de tarefas;
- Alteração do status das tarefas;
- Marcação de tarefas como concluídas;
- Criação de subtarefas vinculadas a tarefas principais;
- Visualização das tarefas cadastradas.

## 🛠️ Tecnologias utilizadas

### Frontend
- React — desenvolvimento da interface do usuário.

### Backend
- Node.js — ambiente de execução JavaScript.
- Express — framework para desenvolvimento da API.

### Bancos de dados
- PostgreSQL — banco de dados relacional, responsável pelo cadastro de usuários e autenticação.
- MongoDB — banco de dados não relacional (NoSQL), responsável pelo armazenamento e gerenciamento das tarefas e subtarefas.

### Ferramentas
- Git — controle de versão.
- GitHub — hospedagem do repositório e colaboração entre os integrantes.

## 🗄️ Arquitetura de banco de dados

O sistema utilizará uma arquitetura híbrida de persistência de dados, integrando dois tipos de bancos de dados para atender às diferentes necessidades da aplicação.

| Banco de dados | Tipo | Responsabilidade |
|---|---|---|
| PostgreSQL | Relacional (SQL) | Cadastro de usuários e autenticação |
| MongoDB | Não relacional (NoSQL) | Tarefas, prioridades, status e subtarefas |

### PostgreSQL — Gerenciamento de usuários

Será utilizado para armazenar os dados relacionados aos usuários do sistema, permitindo o cadastro, a autenticação e o gerenciamento das informações necessárias para o acesso à plataforma.

### MongoDB — Gerenciamento de tarefas

Será utilizado para armazenar e gerenciar as tarefas dos usuários, incluindo suas prioridades, status, informações de organização e possíveis subtarefas.

