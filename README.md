# StreetFix — MERN Stack Application

A full-stack civic issue reporting platform built with MongoDB, Express.js, React (Vite), and Node.js.

## 📁 Project Structure

```
MERN-AUTH/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page-level components
│   │   ├── assets/          # Static assets
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json          # Vercel deployment config
│
├── server/                  # Node.js + Express backend
│   ├── config/              # Database connection
│   ├── controllers/         # Route handler logic
│   ├── middleware/          # Auth middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API route definitions
│   ├── uploads/             # Uploaded images (git-ignored)
│   ├── server.js            # Entry point
│   ├── .env.example         # Environment variable template
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/tamilselvam5884771-alt/Mern-Auth.git
cd Mern-Auth
```

### 2. Setup Backend
```bash
cd server
cp .env.example .env      # Fill in your values
npm install
npm run server            # Runs with nodemon on PORT 4000
```

### 3. Setup Frontend
```bash
cd client
npm install
npm run dev               # Runs on http://localhost:5173
```

## 🌐 Deployment

### Backend → Render / Railway
| Setting | Value |
|---|---|
| **Root Directory** | `server` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

Set the following environment variables in your hosting dashboard:
```
MONGODB_URI=
JWT_SECRET=
NODE_ENV=production
SMTP_USER=
SMTP_PASS=
SENDER_GMAIL=
```

### Frontend → Vercel
| Setting | Value |
|---|---|
| **Root Directory** | `client` |
| **Framework** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

Set environment variables in Vercel:
```
VITE_BACKEND_URL=https://your-backend-url.onrender.com
```

## 🔑 Environment Variables

Copy `server/.env.example` to `server/.env` and fill in:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `NODE_ENV` | `development` or `production` |
| `SMTP_USER` | SMTP username (Brevo/SendGrid) |
| `SMTP_PASS` | SMTP password |
| `SENDER_GMAIL` | Sender email address |

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router v7 |
| Styling | CSS3, Leaflet Maps |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs, Cookie-parser |
| File Upload | Multer |
| Email | Nodemailer |
