# Task Management App


## Features

- Create Tasks
- Delete Tasks
- Search Tasks
- Task Priority Management
- Task Status Management
- Redux Toolkit State Management
- Async API Handling with createAsyncThunk
- Form Validation using zod


---

# Tech Stack

## Frontend

- React
- TypeScript
- Redux Toolkit
- React Hook Form
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- Zod

---

# Folder Structure

```bash
Frontend/
src/
│
├── components/
│   ├── SearchBar.tsx
│   ├── TaskCard.tsx
│   └── TaskForm.tsx
│
├── hooks/
│   └── redux.ts
│
├── types/
│   └── types.ts
├── store/
    └── store.ts
│   └── taskSlice.ts
│
├── pages/
│   └── Dashboard.tsx

├── schema/
│   └── schema.ts
     
├── api/
│   └── axios.ts
│
└── App.tsx
└── index.tsx
└── index.css

# Backend Folder Structure

```bash
backend/
│
├── src/
│   │
│   │
│   ├── controllers/
│   │   └── task.controller.ts
│   │
│   │
│   ├── routes/
│   │   └── task.route.ts
│   │
│   ├── middleware/
│   │   └── delete.middleware.ts
│   │
│   ├── store/
│   │   └── store.ts
│   │
│   ├── types/
│   │   └── types.ts

│   ├── validations/
│   │   └── validation.ts
│   │
│   ├── index.ts
│   └── server.ts
│
├── .env
├── package.json
├── tsconfig.json


git clone https://github.com/your-username/task-management-app.git
cd task-management-app
cd backend
npm install
npm run dev

cd frontend
npm install
npm run dev


