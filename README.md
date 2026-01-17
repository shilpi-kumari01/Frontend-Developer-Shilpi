# 🛒 Slooze – Commodities Management System (Front-End)

This project is a Front-End implementation of the **Slooze Take-Home Challenge**, focused on building a **role-based Commodities Management System** with authentication, protected routes, and UI-level access control.

The application demonstrates clean UI architecture, role-based access control (RBAC), and scalable front-end practices using modern technologies.

---

## 🚀 Live Demo
🔗 https://your-vercel-link.vercel.app

---

## 📂 GitHub Repository
🔗 https://github.com/your-username/slooze-frontend-challenge

---

## 🧩 Features Implemented

### 🔐 Authentication & Access Control
- Email & password based login
- Session stored using localStorage
- Role-based routing & UI restrictions

### 👥 Role-Based Access
| Feature            | Manager | Store Keeper |
|--------------------|---------|--------------|
| Login              | ✅      | ✅           |
| Dashboard          | ✅      | ❌           |
| View Products      | ✅      | ✅           |
| Add / Edit Product | ✅      | ✅           |
| Role-Based Menu    | ✅      | ✅           |

---

### 📊 Dashboard (Manager Only)
- Overview section for commodities
- Protected route (Store Keeper cannot access)

---

### 📦 Product Management
- View all products
- Add new products
- Edit existing products
- Mocked API responses for demonstration

---

### 🎨 UI Enhancements
- Light / Dark mode toggle
- Theme persistence using localStorage
- Responsive design using Tailwind CSS

---

### 🛡️ Bonus Implementations
- Role-based menu visibility
- Route guards for unauthorized access
- Disabled restricted UI actions dynamically

---

## 🛠️ Tech Stack

### Frontend
- **Next.js**
- **TypeScript**
- **Tailwind CSS**
- **Apollo Client (Mocked Data)**

### Backend (Mocked)
- API responses are mocked using static data
- Backend architecture aligned with:
  - NestJS
  - GraphQL
  - Prisma

---

## 🧪 Sample Login Credentials

### Manager
