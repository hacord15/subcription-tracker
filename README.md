# Subscription & Workflow API

SubDub is a backend API service built with **Node.js**, **Express**, and **MongoDB** that manages **user authentication**, **subscriptions**, and **workflow automation**.  
It is designed with scalability and modularity in mind, using **JWT for authentication**, **bcrypt for password hashing**, and middleware-based error handling.

---

## 🚀 Features

- 🔐 **Authentication**
  - User signup, login, and JWT-based authentication.
  - Secure password storage using bcrypt.

- 👤 **User Management**
  - CRUD operations for user accounts.
  - Cookie-based session support.

- 📦 **Subscriptions**
  - Track and manage user subscriptions.
  - Subscription API endpoints.

- ⚙️ **Workflows**
  - Workflow management using Upstash Workflow.

- 🛡 **Security**
  - Centralized error handling.
  - Optional ArcJet middleware (for request inspection & security).

---

## 🛠 Tech Stack

- **Node.js** + **Express**
- **MongoDB** + **Mongoose**
- **JWT** (jsonwebtoken)
- **bcryptjs**
- **dotenv** for environment configuration
- **Day.js** for date/time utilities
- **Morgan** & **Debug** for logging
- **Nodemon** (development)

---

## 📂 Project Structure

