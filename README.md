# 🔄 SkillSwap Platform

> **Exchange Skills. Grow Together.**
> A full-stack skill-matching platform built with **Spring Boot** (backend) and **React** (frontend).

---

## ✨ Features

| Feature | Details |
|---|---|
| 👤 User Profiles | Name, email, bio, avatar, skills offered & wanted |
| 🎯 Skill Matching | Bidirectional matching + overlap-score ranking |
| 🔍 Search | Real-time filter on user list |
| ✏️ CRUD | Create, Read, Update, Delete users via REST |
| 🗄️ Zero-Config Dev | H2 in-memory DB by default (no MySQL required) |
| 📦 Sample Data | 5 pre-seeded users on startup |
| 🌐 REST API | Full CRUD + `/api/matches/{id}` + `/api/health` |

---

## 🚀 Quick Start

### Prerequisites
- **Java 17+** and **Maven 3.8+**
- **Node.js 18+** and **npm**

### 1 – Start Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
The server starts on **http://localhost:8080**
H2 console available at **http://localhost:8080/h2-console**

### 2 – Start Frontend (React)
```bash
cd frontend
npm install
npm start
```
Opens at **http://localhost:3000**

---

## 🗄️ Using MySQL instead of H2

1. Create database: `CREATE DATABASE skillswap;`
2. Edit `backend/src/main/resources/application.properties`:
   - Set `spring.profiles.active=mysql`
   - Update credentials in `application-mysql.properties`
3. Restart the backend.

---

## 🌐 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/health`         | Health check |
| GET    | `/api/users`          | List all users |
| GET    | `/api/users/{id}`     | Get user by ID |
| POST   | `/api/register`       | Create user |
| PUT    | `/api/users/{id}`     | Update user |
| DELETE | `/api/users/{id}`     | Delete user |
| GET    | `/api/matches/{id}`   | Get skill matches for user |

---

## 📁 Project Structure

```
skillswap/
├── backend/
│   ├── src/main/java/com/skillswap/
│   │   ├── config/DataSeeder.java         ← Sample data
│   │   ├── controller/UserController.java ← REST endpoints
│   │   ├── model/User.java                ← JPA entity
│   │   ├── repository/UserRepository.java ← Spring Data JPA
│   │   ├── service/MatchService.java      ← Matching logic
│   │   ├── service/UserService.java       ← User CRUD
│   │   └── SkillSwapApplication.java      ← Entry point
│   └── src/main/resources/
│       ├── application.properties         ← H2 (default)
│       └── application-mysql.properties   ← MySQL profile
└── frontend/
    └── src/
        ├── api.js                         ← Axios client
        ├── App.js                         ← Router
        ├── index.css                      ← Design system
        ├── components/
        │   ├── Navbar.js
        │   ├── UserCard.js
        │   └── RegisterModal.js
        └── pages/
            ├── Home.js
            ├── UsersPage.js
            ├── MatchesPage.js
            └── RegisterPage.js
```

---

## 🛠️ Tech Stack

**Backend:** Java 17, Spring Boot 3.2, Spring Data JPA, H2 / MySQL, Lombok, Maven  
**Frontend:** React 18, React Router 6, Axios, react-hot-toast, CSS (custom design system)

---

## 📝 License

MIT © SkillSwap
