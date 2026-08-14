# 📚 Monitoria CEMCS

Sistema web desenvolvido para gerenciamento e agendamento de monitorias acadêmicas.

O projeto foi desenvolvido utilizando as três principais camadas do desenvolvimento front-end:

- HTML — estrutura;
- CSS — apresentação e responsividade;
- JavaScript — comportamento e interações.

---

## 🎯 Objetivo

O sistema Monitoria CEMCS tem como objetivo simular uma plataforma para gerenciamento de monitorias, permitindo que o usuário realize login, visualize informações no dashboard, agende monitorias e gerencie seus agendamentos.

O projeto faz parte da atividade de implementação da camada de comportamentos e interações utilizando JavaScript.

---

## 🚀 Funcionalidades

### 🔐 Sistema de Login

- Validação de campos obrigatórios;
- Validação do formato do e-mail;
- Validação de senha mínima de 6 caracteres;
- Simulação de autenticação;
- Redirecionamento para o dashboard;
- Mensagens de erro;
- Mensagens de sucesso;
- Botão para visualizar/ocultar senha;
- Proteção da página de dashboard;
- Logout.

### 📊 Dashboard

- Cards com estatísticas;
- Quantidade de monitorias agendadas;
- Quantidade de disciplinas;
- Quantidade de monitorias realizadas;
- Quantidade de avisos;
- Exibição dinâmica das próximas monitorias;
- Área de avisos.

### 📅 Agendamento

- Formulário interativo;
- Validação dos campos;
- Seleção de disciplina;
- Seleção de data;
- Seleção de horário;
- Campo de observação;
- Prevenção de agendamentos duplicados;
- Lista dinâmica de agendamentos;
- Cancelamento de agendamentos;
- Modal de confirmação.

### 🧭 Navegação

- Menu lateral;
- Navegação entre Dashboard, Agendamento e Meus Agendamentos;
- Menu responsivo para dispositivos móveis;
- Fechamento automático do menu após navegação.

### 💾 Armazenamento

Os dados da aplicação são armazenados utilizando `localStorage`.

Isso permite que os agendamentos permaneçam disponíveis mesmo após atualizar a página.

---

## 🗂️ Estrutura do projeto

```text
monitoria-cemcs/
│
├── index.html
├── dashboard.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    └── script.js
