
---

## 🔐 Authentication Flow

- Users can register and log in using email and password
- Passwords are securely hashed using bcrypt
- JWT is generated on successful login/registration
- JWT is required for all protected routes
- Auth middleware verifies the token and attaches the user to the request

---

## 📡 API Endpoints

### Auth APIs

| Method | Endpoint | Description |
|------|--------|------------|
| POST | /auth/register | Register a new user |
| POST | /auth/login | Login a user |

---

### Deal APIs

| Method | Endpoint | Description |
|------|--------|------------|
| GET | /deals | Fetch all available deals |
| GET | /deals/:id | Fetch deal details |

---

### Claim API

| Method | Endpoint | Description |
|------|--------|------------|
| POST | /deals/:id/claim | Claim a deal |

**Rules enforced:**
- User must be authenticated
- Locked deals require verified users
- Duplicate claims are prevented

---

### User Dashboard APIs

| Method | Endpoint | Description |
|------|--------|------------|
| GET | /user/profile | Fetch user profile |
| GET | /user/claims | Fetch claimed deals |

---

## 🛡 Authorization Logic

- Unauthenticated users cannot access protected routes
- Users can only view their own claims
- Unverified users cannot claim locked deals
- Duplicate claim requests are blocked at backend level

---

## ⚠️ Error Handling

- Controllers use try/catch blocks
- Meaningful HTTP status codes are returned
- Clear error messages are sent to the frontend

(Centralized error handling can be added as a future enhancement.)

---

## 🔄 Frontend–Backend Integration Strategy

- Frontend was completed first
- Backend APIs were designed to match frontend responsibilities
- No frontend UI rework was required after backend integration
- Backend acts purely as an implementation layer

---

## 🚀 How to Run Locally

### 1️⃣ Install Dependencies

### 2️⃣ Environment Variables

Create a `.env` file in the root of the backend folder:


### 3️⃣ Start Server

Backend will start on:

---

## 📊 Project Status

- Core backend functionality implemented
- Authentication and authorization working
- Deal and claim system complete
- User dashboard APIs integrated

Optional future improvements:
- Admin verification flow
- Centralized error handling
- Backend search and pagination

---

## 🧠 Assignment Note

This backend fulfills all mandatory requirements specified in the assignment, focusing on:

- Correct data flow
- Secure authentication
- Clean architecture
- Backend–frontend alignment

---

## 👤 Author

** Nigam Kumar **  
Full-Stack Developer
