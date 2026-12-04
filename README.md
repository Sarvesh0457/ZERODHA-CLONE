<div align="center">

<img src="frontend/public/Media/Images/logo.png" alt="DhanCore logo" width="220" />

# DhanCore: A Full-Stack Stock Trading Platform

**A Zerodha-inspired brokerage web app built with the MERN stack.** It includes a marketing website, secure user authentication, and a trading dashboard with holdings, positions, orders, and live charts.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT_+_bcrypt-000000?logo=jsonwebtokens&logoColor=white)
![Chart.js](https://img.shields.io/badge/Charts-Chart.js-FF6384?logo=chartdotjs&logoColor=white)
![Material UI](https://img.shields.io/badge/UI-Material_UI_+_Bootstrap-007FFF?logo=mui&logoColor=white)

[Features](#-features) •
[Tech Stack](#-tech-stack) •
[Architecture](#-architecture) •
[Getting Started](#-getting-started) •
[API](#-api-reference) •
[What I Learned](#-what-i-learned)

</div>

---

## 📌 Overview

DhanCore copies the main user journey of a modern Indian stock broker like Zerodha:

1. A visitor lands on the **marketing website**, reads about the product and pricing, and **signs up**.
2. After logging in, the user is sent to a separate **trading dashboard**.
3. In the dashboard, the user can view their **portfolio**, check **holdings and positions**, see **charts**, and place **buy/sell orders** from a watchlist.

The project is made of **three separate applications** that work together, much like a real product team would split a frontend site, a web app, and an API:

| App | What it is | Port |
|---|---|---|
| `frontend/` | Public landing site: home, about, pricing, signup, and login | `3000` |
| `dashboard/` | Logged-in trading dashboard (protected) | `3001` |
| `Backend/` | REST API with authentication and the database | `3002` |

> **In short:** a full-stack trading platform clone with authentication shared across apps, a REST API, MongoDB storage, and data visualisation.

---

## 📸 Screenshots

<!-- Add your screenshots to a docs/screenshots/ folder using these file names -->

| Landing Page | Signup / Login |
|---|---|
| ![Landing page](docs/screenshots/landing.png) | ![Signup](docs/screenshots/signup.png) |

| Dashboard Summary | Holdings with Chart |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Holdings](docs/screenshots/holdings.png) |

---

## ✨ Features

### 🌐 Landing Website (`frontend`)
- Multi-page marketing site (**Home, About, Pricing**) built with React Router
- **Signup and Login** forms with toast notifications for success and error messages
- The navbar **changes with login state** and shows Signup/Login or Logout
- Custom **404 Not Found** page
- Responsive layout built with Bootstrap

### 🔐 Authentication (`Backend`)
- Passwords **hashed with bcrypt** (12 salt rounds) through a Mongoose `pre('save')` hook
- **JWT tokens** stored in **`httpOnly` cookies**, so browser JavaScript cannot read them
- Tokens expire after **3 days**
- A `/verify` endpoint lets **both React apps share one login session**
- **CORS** allows only the frontend and dashboard origins, with credentials enabled

### 📊 Trading Dashboard (`dashboard`)
- **Protected routes**: users who are not logged in are sent back to signup
- **Watchlist** with hover actions to **Buy / Sell**, plus a **doughnut chart** of the watchlist
- **Buy Action Window**: a modal that places orders through the API
- **Holdings**: portfolio table with P&L and a **bar chart** of stock prices (Chart.js)
- **Positions, Orders, Funds, and Apps** pages
- **Profile dropdown** with logout
- Global UI state handled with the **React Context API**

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, React Router v7, Bootstrap 5, Axios, React-Toastify, react-cookie |
| **Dashboard** | React 19, Material UI (MUI) v7, Chart.js + react-chartjs-2, Context API |
| **Backend** | Node.js, Express 5, Mongoose, JSON Web Token, bcryptjs, cookie-parser, CORS, dotenv |
| **Database** | MongoDB (Atlas or local) |
| **Tooling** | Create React App, Nodemon, Jest + React Testing Library |

---

## 🏗 Architecture

```
┌──────────────────────┐        ┌──────────────────────┐
│  Landing Site (3000) │        │   Dashboard (3001)   │
│  React + Bootstrap   │        │  React + MUI + Charts│
│                      │        │                      │
│  Signup / Login ─────┼──┐  ┌──┼── ProtectedRoute     │
└──────────────────────┘  │  │  └──────────────────────┘
                          │  │
            httpOnly JWT cookie (sent with every request)
                          │  │
                    ┌─────▼──▼─────────────┐
                    │  Express API (3002)  │
                    │  /signup  /login     │
                    │  /verify  /logout    │
                    │  /allHoldings ...    │
                    └──────────┬───────────┘
                               │ Mongoose
                    ┌──────────▼───────────┐
                    │       MongoDB        │
                    │ users · holdings ·   │
                    │ positions · orders   │
                    └──────────────────────┘
```

**How the login flow works:**
1. The user logs in on the landing site, and the API checks the password with bcrypt.
2. The API signs a JWT and sets it as an `httpOnly` cookie.
3. The user is redirected to the dashboard. Its `AuthContext` calls `/verify`, the cookie is sent automatically, and the API returns the username.
4. If verification fails, `ProtectedRoute` sends the user back to the signup page.

---

## 📁 Project Structure

```
Zerodha-Clone/
├── Backend/
│   ├── Controllers/      # Signup & Login logic
│   ├── Middlewares/      # JWT verification
│   ├── Model/            # Mongoose models (User, Holding, Position, Order)
│   ├── Schemas/          # Mongoose schemas
│   ├── Routes/           # Auth routes
│   ├── Util/             # JWT token generator
│   └── index.js          # Express app entry point
│
├── frontend/
│   └── src/landing_page/
│       ├── home/         # Hero, Awards, Stats, Pricing, Education
│       ├── about/        # About page & team
│       ├── pricing/      # Brokerage pricing
│       ├── signup/       # Signup & Login forms
│       └── Context/      # Auth context
│
└── dashboard/
    └── src/
        ├── components/   # Summary, Holdings, Positions, Orders, WatchList, Charts...
        └── Context/      # Auth context
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier works) or a local MongoDB

### 1. Clone the repository
```bash
git clone https://github.com/Sarvesh0457/Zerodha-Clone.git
cd Zerodha-Clone
```

### 2. Set up the backend
```bash
cd Backend
npm install
cp .env.example .env     # then fill in your values
npm start                # runs on http://localhost:3002
```

`.env` variables:

| Variable | Description |
|---|---|
| `PORT` | API port (default `3002`) |
| `MONGO_URL` | MongoDB connection string |
| `TOKEN_KEY` | Secret used to sign JWTs (use a long random string) |
| `FRONTEND` | Landing site URL, e.g. `http://localhost:3000` |
| `DASHBOARD` | Dashboard URL, e.g. `http://localhost:3001` |

### 3. Start the landing site
```bash
cd frontend
npm install
npm start                # runs on http://localhost:3000
```

### 4. Start the dashboard
```bash
cd dashboard
npm install
# The dashboard must run on port 3001
PORT=3001 npm start              # macOS / Linux / Git Bash
# $env:PORT=3001; npm start      # Windows PowerShell
```

### 5. Try it out
Open **http://localhost:3000**, create an account, and you will be redirected to the dashboard. 🎉

> 💡 **Sample data:** `Backend/index.js` contains commented-out `/addHoldings` and `/addPositions` routes with sample stock data. Uncomment them, open each URL once to fill the database, then comment them out again.

---

## 📡 API Reference

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/signup` | Create an account and set the JWT cookie | — |
| `POST` | `/login` | Log in and set the JWT cookie | — |
| `POST` | `/verify` | Check the cookie and return the username | Cookie |
| `POST` | `/logout` | Clear the auth cookie | Cookie |
| `GET` | `/allHoldings` | List portfolio holdings | — |
| `GET` | `/allPositions` | List open positions | — |
| `POST` | `/newOrder` | Place a buy/sell order `{ name, qty, price, mode }` | — |

---

## 🧠 What I Learned

- Structuring a **multi-app system** (two React clients and one API) and connecting them with **one shared login session**
- Building **secure authentication** with hashed passwords, JWTs, and `httpOnly` cookies instead of `localStorage`
- Configuring **CORS with credentials** for requests between different origins
- Modelling financial data with **MongoDB and Mongoose**
- Managing global state with the **React Context API** and protecting routes on the client
- Visualising data with **Chart.js** (bar and doughnut charts)

---

## 🗺 Roadmap

- [ ] Link holdings, positions, and orders to each logged-in user
- [ ] Protect trading endpoints with the JWT middleware
- [ ] Live market prices through a stock market API or WebSockets
- [ ] Move API URLs into environment variables for deployment
- [ ] Deploy (Vercel for the frontends, Render for the API, MongoDB Atlas for the database)
- [ ] More unit and integration tests

---

## ⚠️ Disclaimer

This is an **educational project** made for learning and portfolio purposes. It is **not affiliated with, endorsed by, or connected to Zerodha Broking Ltd.** All trademarks belong to their respective owners. No real trades are placed.

---

<div align="center">

### 👤 Author

**Sarvesh**

[![GitHub](https://img.shields.io/badge/GitHub-Sarvesh0457-181717?logo=github)](https://github.com/Sarvesh0457)

If you found this project useful, please consider giving it a ⭐!

</div>
