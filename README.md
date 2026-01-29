Startup Benefits Platform
A full-stack web application that helps early-stage startups access exclusive SaaS deals and benefits.
The project focuses on clear application flow, clean UI/UX, and well-structured backend architecture.
Application Overview
Early-stage startups often struggle to afford premium SaaS tools.
This platform provides curated deals on cloud services, marketing tools, analytics platforms, and productivity software.
Public deals are accessible to all users
Locked deals require user verification before claiming
End-to-End Application Flow
User visits the landing page
User browses available deals
Locked deals clearly show access restrictions
User opens a deal to view details and eligibility
Eligible users can claim a deal
Claimed deals appear in the dashboard with status tracking
Frontend Architecture
Built using Next.js (App Router) with TypeScript and Tailwind CSS.
Pages
/ – Landing page with animated hero section
/deals – Deals listing with search and filters
/deals/[id] – Deal details and claim action
/dashboard – User dashboard with claimed deals
UI & Animations
Framer Motion used for subtle animations
Clear visual distinction for locked deals
Micro-interactions for better feedback
Animations used only where they improve clarity
Authentication & Authorization
JWT-based authentication
Passwords securely hashed using bcrypt
JWT required for all protected routes
Auth middleware validates token and user
Authorization Rules
Only authenticated users can claim deals
Locked deals require verified users
Users can access only their own claims
Duplicate claims are prevented at backend level
Deal Claiming Logic
User clicks Claim Deal
Backend validates authentication and eligibility
Claim record is created with status pending
Claim status is displayed in the dashboard
Frontend ↔ Backend Interaction
REST APIs used for data communication
APIs include:
Fetch all deals
Fetch single deal
Claim a deal
Fetch user claimed deals
Protected APIs require JWT token
API Endpoints
Auth
POST /auth/register – Register user
POST /auth/login – Login user
Deals
GET /deals – Fetch all deals
GET /deals/:id – Fetch deal details
Claims
POST /deals/:id/claim – Claim a deal
User
GET /user/profile – User profile
GET /user/claims – Claimed deals
Error Handling
try/catch used in controllers
Proper HTTP status codes
Clear error messages returned to frontend
Known Limitations
Verification flow is mocked
No admin dashboard
No pagination or caching
Production Improvements
Admin panel for deal management
Role-based access control
Pagination and search optimization
Rate limiting and security headers
Improved accessibility
Tech Stack
Frontend
Next.js (App Router)
TypeScript
Tailwind CSS
Framer Motion
Backend
Node.js
Express.js
MongoDB (Mongoose)
JWT Authentication
How to Run Locally
Backend
cd startup-benefits-backend
npm install
npm start
Frontend
cd startup-benefits
npm install
npm run dev
Frontend: http://localhost:3000
Backend: http://localhost:5001
Assignment Note
This project fulfills all mandatory assignment requirements with focus on:
Correct application flow
Secure authentication & authorization
Clean backend architecture
Strong frontend–backend alignment
Author
Nigam Kumar
Full-Stack Developer
