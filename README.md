# 🎭 qa-playwright

Projeto acadêmico de automação de testes E2E e API desenvolvido com **Playwright** e **TypeScript**, aplicando boas práticas de QA e uso de **IA generativa** (Claude Code) na criação e evolução dos cenários de teste.

---

## 📌 Sobre o Projeto

Este repositório reúne suítes de testes automatizados para duas aplicações distintas, cobrindo fluxos funcionais, validações de API e cenários BDD:

| Aplicação | Tipo | Descrição |
|---|---|---|
| **Task Manager** | E2E + API | Gerenciamento de tarefas — CRUD via UI e API REST |
| **OrangeHRM** | E2E + BDD | Sistema de RH — cadastro de colaboradores (fluxos positivos e negativos) |

---

## 🧪 Cobertura de Testes

### ✅ Task Manager (`task.spec.ts`, `home.spec.ts`)
- Verificação de disponibilidade da aplicação
- Cadastro de nova tarefa via UI
- Prevenção de tarefa duplicada (validação de erro)
- Limpeza de massa de dados via API antes dos testes

### ✅ OrangeHRM — PIM · Add Employee (`addEmployee.spec.ts`, `CT-BDD-001.spec.ts`)

**Cenários Positivos:**
- `CT-BDD-001` · Cadastro completo com dados válidos + redirecionamento ao perfil
- `CT-BDD-002` · Employee ID editado manualmente
- `CT-BDD-003` · Colaborador visível na listagem com status ativo
- `CT-BDD-004` · Upload de foto PNG válido
- `CT-BDD-005` · Criação de credenciais de login para novo colaborador

**Cenários Negativos:**
- `CT-BDD-006` · Salvar sem First Name exibe erro de validação
- `CT-BDD-007` · Username duplicado exibe "Already exists"
- `CT-BDD-008` · Upload de PDF exibe erro de formato inválido

---

## 🗂️ Estrutura do Projeto

```
qa-playwright/
├── tests/
│   ├── home.spec.ts              # Teste de disponibilidade da aplicação
│   ├── task.spec.ts              # Testes de CRUD de tarefas
│   ├── addEmployee.spec.ts       # Testes BDD — cadastro de colaboradores
│   ├── CT-BDD-001.spec.ts        # Cenário BDD detalhado
│   └── support/
│       ├── helpers.ts            # Helpers de API (delete/post tasks)
│       └── pages/
│           └── tasks/
│               └── index.ts      # Page Object — Tasks Page
├── playwright.config.ts          # Configuração do Playwright
├── package.json
└── README.md
```

---

## 🛠️ Tecnologias

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Chromium](https://img.shields.io/badge/Chromium-4285F4?style=flat&logo=google-chrome&logoColor=white)

---

## 🤖 IA Aplicada à QA

Este projeto foi desenvolvido com apoio de **IA generativa**, utilizando:

- **Claude Code** — geração e revisão de cenários de teste, escrita de casos BDD e refatoração de código
- **Model Context Protocol (MCP)** — integração entre agentes de IA e o Playwright para automação assistida

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Yarn ou npm

### Instalação

```bash
# Instalar dependências
yarn install

# Instalar browsers do Playwright
yarn playwright:install
```

### Executar os testes

```bash
# Todos os testes
yarn test

# Interface visual (UI Mode)
yarn test:ui

# Modo debug
yarn test:debug
```

### Pré-condição para os testes do Task Manager

Os testes de Task Manager dependem de uma API local rodando em `http://localhost:3333` e da aplicação em `http://localhost:8080`. Certifique-se de que ambas estão no ar antes de executar.

---

## 📊 Reporter

O projeto utiliza o **HTML Reporter** do Playwright. Após a execução, o relatório é gerado automaticamente e pode ser aberto com:

```bash
npx playwright show-report
```

---

## 📐 Padrões Utilizados

- **Page Object Model (POM)** — abstração das páginas em classes reutilizáveis
- **Helpers de API** — limpeza e criação de massa de dados via API antes dos testes
- **BDD / Gherkin** — cenários escritos no formato Given/When/Then
- **Conventional Commits** — padronização das mensagens de commit

---

## 👨‍💻 Autor

**Marcus Vinícius Novais** — Analista de QA  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/marcus-vinicius-oliveira-novais)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/NovaisQA1510)
