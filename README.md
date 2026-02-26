# 🏎️ F1 Minimal API

API CRUD minimalista desenvolvida com Node.js e Fastify, simulando o gerenciamento de pilotos da Fórmula 1.

## 🚀 Tecnologias Utilizadas

- Node.js
- Fastify

## 📁 Estrutura do Projeto

src/
 ├── server.js
 ├── routes/
 │     └── drivers.js
 └── data/
       └── drivers.js

## ⚙️ Como Executar o Projeto

1. Clone o repositório:

git clone https://github.com/mavinogueira/f1-minimal-api.git

2. Instale as dependências:

npm install

3. Execute em modo desenvolvimento:

npm run dev

O servidor será iniciado em:
http://localhost:3333

## 📌 Endpoints Disponíveis

GET /drivers  
GET /drivers/:id  
POST /drivers  
PUT /drivers/:id  
DELETE /drivers/:id  

## 🧠 Sobre o Projeto | Desenvolvido pela DIO 

Este projeto demonstra a criação de uma API REST leve e eficiente utilizando o Fastify, com foco em organização de código, estrutura modular e implementação de operações CRUD básicas.

A proposta é apresentar uma solução simples, clara e funcional, ideal para fins de aprendizado ou como base para evoluções futuras com banco de dados e validações avançadas.
