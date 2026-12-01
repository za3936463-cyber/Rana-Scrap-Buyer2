# Rana Scrap Buyer Dammam — Full-Stack Web Application

Production-ready full-stack website for **Rana Scrap Buyer Dammam** (Dammam, Saudi Arabia), built with:

- **Frontend:** Next.js 15 (App Router), React 19, Tailwind CSS v4, Motion for React, Lucide React
- **Backend:** Node.js, Express.js REST API, Helmet, CORS, Express Rate Limit
- **Database:** MongoDB & Mongoose (`CustomerInquiries` collection)
- **Languages:** English (LTR), Urdu — اردو (RTL), Arabic — العربية (RTL)

---

## Project Structure

```text
.
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   └── inquiryController.js
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   └── validateInquiry.js
│   │   ├── models/
│   │   │   └── CustomerInquiry.js
│   │   └── routes/
│   │       └── inquiryRoutes.js
│   └── tests/
│       └── inquiry.test.js
└── frontend/
    ├── .env.example
    ├── next.config.mjs
    ├── postcss.config.mjs
    ├── package.json
    ├── public/images/
    │   ├── logo/rana-logo.jpg
    │   ├── services/ (16 service images)
    │   └── gallery/
    └── src/
        ├── app/ (Home, About, Services, Gallery, Contact, sitemap.xml, robots.txt)
        ├── components/
        ├── context/LanguageContext.js
        └── data/
```

---

## 1. Backend Setup & Running

1. Navigate to `backend/`:
   ```bash
   cd backend
   npm install
   ```
2. Create `backend/.env` from `backend/.env.example`:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/rana_scrap_buyer_dammam
   CORS_ORIGIN=http://localhost:3000
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX=30
   ```
3. Ensure MongoDB is running locally or provide a MongoDB Atlas connection string in `MONGODB_URI`.
4. Run tests:
   ```bash
   npm test
   ```
5. Start development or production server:
   ```bash
   npm run dev
   # or for production:
   npm start
   ```

API Endpoints:
- `GET /api/health` — Returns server and MongoDB connection status.
- `POST /api/inquiries` — Validates, sanitizes, and saves inquiries to the `CustomerInquiries` collection.

---

## 2. Frontend Setup & Running

1. Navigate to `frontend/`:
   ```bash
   cd frontend
   npm install
   ```
2. Create `frontend/.env.local` from `frontend/.env.example`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_SITE_URL=https://ranascrapbuyerdammam.com
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
4. Production build:
   ```bash
   npm run build
   npm start
   ```

---

## 3. Production Deployment Notes

- **Backend:** Deploy `backend/` on a Node.js host (Render, Railway, VPS, or Cloud Run) behind HTTPS. Set `NODE_ENV=production`, `MONGODB_URI` (MongoDB Atlas), and `CORS_ORIGIN` to your live frontend domain.
- **Frontend:** Deploy `frontend/` on Vercel or any Node.js host. Set `NEXT_PUBLIC_API_URL` to your live HTTPS backend URL and `NEXT_PUBLIC_SITE_URL` to your live frontend domain.
