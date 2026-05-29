# FisioSystem 🏥

Sistema de gestão clínica para fisioterapeutas.

## Tecnologias

- **React 18** + **Vite** — build rápido e hot reload
- **Tailwind CSS** — estilização utility-first
- **React Router v6** — navegação entre páginas
- **Recharts** — gráficos de relatórios e dashboard
- **Lucide React** — ícones
- **date-fns** — formatação de datas em pt-BR

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Abrir no navegador
http://localhost:5173
```

## Estrutura do projeto

```
src/
├── components/
│   └── layout/
│       ├── MainLayout.jsx   # Layout principal (sidebar + topbar)
│       ├── Sidebar.jsx      # Menu lateral
│       └── Topbar.jsx       # Barra superior
├── pages/
│   ├── Dashboard.jsx        # Visão geral com KPIs e gráficos
│   ├── Patients.jsx         # Lista e busca de pacientes
│   ├── Schedule.jsx         # Agenda semanal
│   ├── Finance.jsx          # Controle financeiro
│   └── Reports.jsx          # Relatórios e gráficos
├── utils/
│   └── mockData.js          # Dados simulados (substituir por API)
├── App.jsx                  # Rotas
├── main.jsx                 # Entry point
└── index.css                # Estilos globais + Tailwind
```

## Próximos passos

- [ ] Conectar com backend (Node.js + Express)
- [ ] Banco de dados PostgreSQL + Prisma
- [ ] Autenticação com JWT
- [ ] Cadastro e edição de pacientes (modal/form)
- [ ] Prontuário clínico por paciente
- [ ] Notificações de consultas
- [ ] Exportar relatórios em PDF

## Paleta de cores

| Token          | Hex       | Uso                        |
|----------------|-----------|----------------------------|
| primary-300    | #1D9E75   | Botões, destaques          |
| primary-50     | #E1F5EE   | Backgrounds suaves         |
| surface-tertiary | #F1F5F4 | Background da página       |

## Fontes

- **Fraunces** — títulos e números (display)
- **DM Sans** — corpo de texto (UI)
