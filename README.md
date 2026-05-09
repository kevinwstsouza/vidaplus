# 🏥 SGHSS VidaPlus Web

Sistema de Gestão Hospitalar e de Serviços de Saúde — interface web desenvolvida com React + Vite para o projeto VidaPlus.

> Projeto acadêmico multidisciplinar

---

## ✨ Funcionalidades

| Módulo | Rota | Requisito |
|---|---|---|
| Dashboard | `/` | — |
| Registo de Pacientes | `/pacientes` | RF001 |
| Agenda de Consultas | `/agenda` | RF002 |
| Telemedicina | `/telemedicina` | RF004 |

- **RF001 – Registo de Paciente:** formulário com nome, CPF, data de nascimento, e-mail e histórico clínico.
- **RF002 – Agenda:** listagem de consultas do dia com horário, médico responsável e status (Confirmado / Aguardando).
- **RF004 – Telemedicina:** interface de atendimento remoto com janela de vídeo, controles de chamada e prontuário eletrônico integrado.

---

## 🚀 Tecnologias

- **React** 18.2
- **React Router DOM** 6.22
- **Lucide React** (ícones)
- **Vite** 5.2
- **Tailwind CSS** 3.4
- **PostCSS** + **Autoprefixer**

---

## 📋 Pré-requisitos

- Node.js `>= 16.0.0`
- npm

---

## ⚙️ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/sghss-vidaplus-web.git

# Acesse a pasta
cd sghss-vidaplus-web

# Instale as dependências
npm install
```

## ▶️ Como executar

```bash
# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

---

## 📁 Estrutura do Projeto

```
sghss-vidaplus-web/
├── public/
├── src/
│   ├── components/
│   │   └── Layout.jsx            # Sidebar + Header principal
│   ├── pages/
│   │   ├── CadastroPaciente.jsx  # RF001
│   │   ├── Agenda.jsx            # RF002
│   │   └── Telemedicina.jsx      # RF004
│   ├── App.jsx                   # Rotas da aplicação
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Tailwind CSS
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 📄 Licença

Este projeto está sob a licença MIT.
