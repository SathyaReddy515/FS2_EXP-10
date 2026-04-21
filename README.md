# 💬 WebSocket Chat Application

A real-time chat application built using **Spring Boot (Backend)** and **React + Vite (Frontend)** with **WebSocket (STOMP protocol)**.

---

## 🚀 Features

- 🔄 Real-time messaging (no refresh)
- ⚡ WebSocket-based communication
- 👥 Multiple users support
- 💬 Chat UI with message alignment
- 🔌 Backend + Frontend integration

---

## 🛠️ Technologies Used

- Backend: Spring Boot (Java 21)
- Frontend: React (Vite)
- Protocol: WebSocket + STOMP
- Tools: IntelliJ IDEA, VS Code

---

## 📁 Project Structure
exp10-websocket/
├── backend/ # Spring Boot project
└── frontend/ # React (Vite) project

---

## ▶️ How to Run

### 🔹 Backend (Spring Boot)

1. Open project in IntelliJ
2. Run:Exp10WebsocketApplication.java
3. Server runs at: http://localhost:8080


---

### 🔹 Frontend (React)

cd frontend
npm install
npm run dev


App runs at: http://localhost:5173

---

## 🔄 How It Works

1. User sends message from React
2. Message goes to `/app/chat`
3. Spring Boot processes it
4. Broadcasts to `/topic/messages`
5. All connected clients receive instantly

---

## 📸 Screenshots

### 🖥️ Backend Running (Spring Boot Terminal)

![Backend Terminal](images/backend.png)

---

### 💻 Frontend Running (Vite Terminal)

![Frontend Terminal](images/fronteend.png)

---

### 💬 Chat Application (Two Tabs)

#### Tab 1
![Chat Tab 1](images/chattab1.png)

#### Tab 2
![Chat Tab 2](images/chattab2.png)

---

## 🧪 Demo

- Open two browser tabs
- Enter different usernames
- Send messages
- Messages appear instantly in both tabs

---

## 🎯 Learning Outcome

- Understanding WebSocket communication
- Using STOMP protocol
- Integrating React with Spring Boot
- Building real-time applications

---

## 📌 Author

- Sathya
