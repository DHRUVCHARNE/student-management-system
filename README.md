# 🎓 Student Management System

A full-stack **Student Management System** that allows administrators to efficiently manage student records, academic results, and related data through a modern web interface.

This project demonstrates a production-style architecture using **TypeScript across the stack**, schema validation, and optimized server-state management.

---

## ✨ Features

* ➕ Add new student records
* 📋 View all students
* ✏️ Update student information 
* ❌ Delete student records
* 🔍 Fast and responsive data fetching with caching
* ✅ Backend validation using schema-based rules

---

## 🏗️ Tech Stack

### **Frontend**

* **React.js** – Component-based UI
* **TypeScript** – Type safety and better DX
* **TanStack Query** – Server state management & caching
* **Axios** – API communication

### **Backend**

* **Express.js** – REST API server
* **TypeScript** – Strongly typed backend
* **Mongoose** – MongoDB object modeling
* **Zod** – Runtime schema validation

### **Database**

* **MongoDB** – NoSQL database for storing student data

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/student-result-management.git
cd student-result-management
```

---

### 2️⃣ Setup Backend

```bash
cd server
bun install
```

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the server:

```bash
bun dev
```

---

### 3️⃣ Setup Frontend

```bash
cd client
bun install
bun dev
```
### 3️⃣ Setup DB

```bash
docker compose up -d
```

---

## 🔌 API Endpoints

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| GET    | `/students`     | Get all students   |
| GET    | `/students/:id` | Get student by ID  |
| POST   | `/students`     | Create new student |
| PUT    | `/students/:id` | Update student     |
| DELETE | `/students/:id` | Delete student     |

---

## 🧠 Validation

All incoming request data is validated using **Zod** schemas before reaching the database, ensuring:

* Correct data types
* Required fields enforcement
* Safer API behavior

---

## 📜 License

This project is licensed under the MIT License.

