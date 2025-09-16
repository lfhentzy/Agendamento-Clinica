# Sistema de Agendamento de Consultas - Clínica Médica

Este é um sistema completo para gerenciar agendamentos de consultas médicas, com backend em **Node.js + Express + MongoDB** e frontend em **Vue 3**. Ele permite criar, listar e validar agendamentos, além de integrar dados de endereço e previsão do tempo via APIs externas.

---

## Funcionalidades

- Criar agendamentos com:
  - Nome do paciente
  - Profissional
  - Data e hora
  - Duração
  - Motivo
  - CEP
- Listar agendamentos existentes
- Validação de campos obrigatórios
- Checagem de conflito de horários
- Integração com APIs:
  - ViaCEP (para endereço)
  - OpenStreetMap (para geolocalização)
  - Open-Meteo (para previsão de precipitação)

---

## Tecnologias Utilizadas

### Backend
- Node.js
- Express
- Mongoose (MongoDB)
- Nodemon (desenvolvimento)

### Frontend
- Vue 3 + Composition API
- Axios (requisições HTTP)
- Tailwind CSS (opcional para estilização)

---

## Setup do Projeto

### Pré-requisitos
- Node.js >= 18
- MongoDB em execução local ou Atlas
- npm ou yarn

### Backend

1. Clone o repositório:

``bash
git clone <url-do-repositorio>
cd backend

    Instale as dependências:

npm install

    Configure variáveis de ambiente (opcional):

    Crie um arquivo .env:

MONGO_URI=mongodb://localhost:27017/clinica
PORT=3000

    Inicie o servidor:

npm run dev

Servidor rodando em: http://localhost:3000
Frontend

    Entre na pasta frontend:

cd frontend

    Instale as dependências:

npm install

    Inicie o servidor de desenvolvimento:

npm run dev

Frontend rodando em: http://localhost:5173
Rotas do Backend
Criar Agendamento

POST /appointments

Body (JSON):

{
  "patientName": "João Silva",
  "professional": "Dra. Maria",
  "date": "2025-09-20T14:30",
  "duration": 60,
  "reason": "Consulta de rotina",
  "cep": "12345678"
}

Response (201 Created):

{
  "_id": "648abc1234567890def",
  "patientName": "João Silva",
  "professional": "Dra. Maria",
  "date": "2025-09-20T14:30:00.000Z",
  "duration": 60,
  "reason": "Consulta de rotina",
  "cep": "12345678",
  "createdAt": "2025-09-15T20:00:00.000Z",
  "updatedAt": "2025-09-15T20:00:00.000Z"
}

Erros comuns:

    400 Bad Request → Campos obrigatórios não preenchidos ou conflito de horário.

    500 Internal Server Error → Erro no servidor.

Listar Agendamentos

GET /appointments

Response (200 OK):

[
  {
    "_id": "648abc1234567890def",
    "patientName": "João Silva",
    "professional": "Dra. Maria",
    "date": "2025-09-20T14:30:00.000Z",
    "duration": 60,
    "reason": "Consulta de rotina",
    "cep": "12345678",
    "createdAt": "2025-09-15T20:00:00.000Z",
    "updatedAt": "2025-09-15T20:00:00.000Z"
  }
]

Estrutura do Projeto

backend/
├─ models/
│  └─ Appointment.js
├─ controllers/
│  └─ AppointmentController.js
├─ routes/
│  └─ appointments.js
├─ src/
│  └─ server.js
frontend/
├─ src/
│  ├─ components/
│  │  └─ AppointmentForm.vue
│  ├─ api/
│  │  └─ axios.js
│  └─ main.js

Observações

    O input de data/hora no frontend utiliza datetime-local, que envia a string "YYYY-MM-DDTHH:mm". O backend converte automaticamente para Date.

    A verificação de conflito de horário é feita com base no campo date e duration.

    Para integrar previsão do tempo, é necessário preencher o CEP corretamente para buscar coordenadas e data da consulta.

Autor

    Luiz Fernando Matias Hentzy