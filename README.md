# 🚀 TaskFlow Dashboard (Next.js)
A modern **Task Management Dashboard** built with **Next.js**, featuring authentication, task tracking, filtering, and a clean responsive UI.


## ✨ Features
* 🔐 Mock Authentication (persisted with Zustand)
* ✅ Create, Edit, Delete Tasks
* 📅 Due Date Picker
* 🔍 Search Tasks
* 🎯 Filter by Status (To Do, In Progress, Completed)
* ⏱ Sort by Due Date
* 🌙 Dark / Light Mode
* 💾 Persistent State (localStorage)
* 🧪 Unit Testing with Jest + React Testing Library


## 🛠 Tech Stack
* **Next.js (App Router)**
* **React Hook Form + Yup** (Form validation)
* **Zustand** (State management + persistence)
* **Tailwind CSS + ShadCN UI**
* **Jest + React Testing Library**


## ⚙️ Installation & Setup

### 1. Clone repo
- git clone https://github.com/Maneesh0333/taskflow-dashboard-nextjs.git

### 2. Navigate
- cd taskflow-dashboard-nextjs

### 3. Install dependencies
- npm install

### 4. Run dev server
- npm run dev

### 5. Run tests
- npm run test

App will run at:
👉 http://localhost:3000


## 🔑 Demo Login

Use the demo credentials:

Email: demo@taskflow.com

Password: 123456


## 📸 Screenshots

### 🔐 Login Page
<img width="1018" height="626" alt="image" src="https://github.com/user-attachments/assets/4fa3a673-3b50-4805-9df3-69ba0a7af9fe" />


### 📊 Dashboard
<img width="1006" height="628" alt="image" src="https://github.com/user-attachments/assets/c245606d-100b-4ece-8f8b-1b73be346f23" />


### ➕ Add Task Modal
<img width="1022" height="627" alt="image" src="https://github.com/user-attachments/assets/dfe07483-3018-4342-aec8-9986f9a0e116" />


## 🧠 Design Decisions

### 1. Zustand for State Management

* Lightweight and simple compared to Redux
* Built-in persistence using middleware
* Ideal for small-to-medium apps

### 2. React Hook Form + Yup

* Efficient form handling with minimal re-renders
* Schema-based validation using Yup
* Clean error handling

### 3. App Router (Next.js)

* Modern routing approach
* Better performance and layout handling

### 4. Component-Based Architecture

* Reusable UI components
* Separation of logic and UI
* Easy scalability

### 5. Persistent Authentication

* Mock login stored in localStorage
* Zustand persist middleware ensures state survives refresh


## 📂 Folder Structure Explained
```bash
app/
  ├── layout.tsx        # Root layout (theme, fonts)
  ├── page.tsx          # Redirect / entry
  ├── login/            # Login page
  └── dashBoard/        # Main dashboard

components/
  ├── ui/               # Reusable UI components (ShadCN)
  ├── taskCard.tsx      # Task display
  ├── task-modal.tsx    # Add/Edit task modal
  ├── statCard.tsx      # Dashboard stats
  ├── searchBar.tsx     # Search functionality
  └── selectDropDown.tsx

store/
  ├── useAuthStore.ts   # Auth state (Zustand + persist)
  └── useTaskStore.ts   # Task state management

lib/
  └── utils.ts          # Utility functions

test/
  ├── auth/             # Login tests
  ├── components/       # UI tests
  └── store/            # Zustand store tests
```

## 🧪 Testing

Run tests with:
npm run test

Includes:
* ✅ Component tests
* ✅ Store tests
* ✅ Authentication tests

## 🎥 Demo
https://github.com/user-attachments/assets/5660c110-7405-4f41-a2c4-39dc30e0bc63

