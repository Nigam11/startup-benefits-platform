# 🚀 Startup Benefits Platform

A full-stack web application that helps early-stage startups access **exclusive SaaS deals and benefits**.  
This project focuses on **clear product flow**, **clean UI/UX**, and a **well-structured backend architecture**.

---

## 📌 Application Overview

Early-stage startups often struggle to afford premium SaaS tools.  
This platform provides curated deals on:

- ☁️ Cloud services  
- 📢 Marketing tools  
- 📊 Analytics platforms  
- 🧰 Productivity software  

🔓 Public deals are accessible to all users  
🔒 Locked deals require user verification before claiming  

---

## 🔁 End-to-End Application Flow

1. User lands on the homepage  
2. Browses available deals  
3. Locked deals clearly show access restrictions  
4. Opens a deal to view details and eligibility  
5. Eligible users can claim the deal  
6. Claimed deals appear in the dashboard with status tracking  

---

## 🎨 Frontend Architecture

Built using **Next.js (App Router)** with **TypeScript** and **Tailwind CSS**.

### Pages
- `/` → Landing page with animated hero section  
- `/deals` → Deals listing with search & filters  
- `/deals/[id]` → Deal details & claim action  
- `/dashboard` → User dashboard with claimed deals  

### UI & Animations
- Framer Motion for subtle animations  
- Clear visual distinction for locked deals  
- Micro-interactions for better user feedback  
- Animations used only where they improve clarity  

---

## 🔐 Authentication & Authorization

- JWT-based authentication  
- Passwords securely hashed using bcrypt  
- JWT required for all protected routes  
- Auth middleware validates token & user  

### Authorization Rules
- Only authenticated users can claim deals  
- Locked deals require verified users  
- Users can access only their own claims  
- Duplicate claims are blocked at backend level  

---

## 🧠 Deal Claiming Logic

1. User clicks **Claim Deal**  
2. Backend validates authentication & eligibility  
3. Claim record is created with status `pending`  
4. Claim status is shown in the dashboard  

---

## 🔄 Frontend ↔ Backend Interaction

- REST APIs used for data communication  
- APIs include:
  - Fetch all deals  
  - Fetch single deal  
  - Claim a deal  
  - Fetch user claimed deals  
- Protected APIs require a valid JWT token  

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|------|---------|-------------|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Login user |

### Deals
| Method | Endpoint | Description |
|------|---------|-------------|
| GET | `/deals` | Fetch all deals |
| GET | `/deals/:id` | Fetch deal details |

### Claims
| Method | Endpoint | Description |
|------|---------|-------------|
| POST | `/deals/:id/claim` | Claim a deal |

### User
| Method | Endpoint | Description |
|------|---------|-------------|
| GET | `/user/profile` | User profile |
| GET | `/user/claims` | Claimed deals |

---

## ⚠️ Error Handling

- Controllers use `try/catch` blocks  
- Proper HTTP status codes returned  
- Clear error messages sent to frontend  

---

## 🚧 Known Limitations

- Verification flow is mocked  
- No admin dashboard  
- No pagination or caching  

---

## 🚀 Production Improvements

- Admin panel for deal management  
- Role-based access control  
- Pagination & search optimization  
- Rate limiting & security headers  
- Improved accessibility  

---

## 🧰 Tech Stack

### Frontend
- Next.js (App Router)  
- TypeScript  
- Tailwind CSS  
- Framer Motion  

### Backend
- Node.js  
- Express.js  
- MongoDB (Mongoose)  
- JWT Authentication  

---

## ▶️ How to Run Locally

### Backend

cd startup-benefits-backend
npm install
npm start

Frontend
cd startup-benefits
npm install
npm run dev
🌐 Frontend: http://localhost:3000
🔌 Backend: http://localhost:5001


Assignment Note
This project fulfills all mandatory assignment requirements with focus on:
Correct application flow
Secure authentication & authorization
Clean backend architecture
Strong frontend–backend alignment


👤 Author
Nigam Kumar
Full-Stack Developer
