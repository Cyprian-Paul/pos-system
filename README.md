# POS System

Scaffold matching the POS end to end sales flow: cashier login, shift management, product scan, cart, customer, payment, receipt, inventory, sales report, loyalty points, and shift close.

## Stack
- Frontend: React (Vite) + Tailwind CSS
- Backend: Node.js + Express
- Database: PostgreSQL
- ORM: Prisma
- Auth: JWT with bcrypt
- Email receipts: SendGrid (add later)
- Payments: Flutterwave (add later)
- SMS receipts: skipped for now, add Africa's Talking or Twilio once you have paying customers

## Background photo
Every screen shows a full page background photo (frontend/public/background.jpg) with a dark overlay so text stays readable. To swap it for a different photo, just replace that file with another one of the same name, or update the url() path in frontend/src/index.css to point at a new filename.

## Setup

### 1. Database
Install PostgreSQL locally, or create a free database on Supabase or Railway.

### 2. Backend
```
cd backend
cp .env.example .env
# fill in DATABASE_URL and JWT_SECRET in .env
npm install
npx prisma migrate dev --name init
npm run dev
```
Backend runs on http://localhost:4000

### 3. Frontend
```
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:5173

### 4. Create your first user
Use the /api/auth/register endpoint (POST) with name, email, password, role to create a cashier account before logging in.

## Flow to code mapping
- Steps 1-2 (Login, Open Shift): auth.routes.js, shift.routes.js, pages/Login.jsx
- Step 3 (Dashboard): pages/Dashboard.jsx
- Steps 4-8 (New Sale, Scan, Check Stock, Add to Cart, Review Cart): pages/NewSale.jsx, product.routes.js
- Step 9 (Customer): customer.routes.js
- Steps 10-14 (Payment, Receipt, Inventory, Sales Report, Loyalty Points): sale.routes.js, sale.controller.js checkout function
- Step 15 (Sales Report): report.routes.js, pages/Reports.jsx
- Step 18 (Close Shift): shift.controller.js closeShift function, pages/CloseShift.jsx

## Not yet built
- Receipt printing (node-thermal-printer, needs a physical thermal printer connected)
- Email receipts (SendGrid, needs API key)
- SMS receipts (add once you have paying customers)
- Payment gateway integration (Flutterwave, needs merchant account)
