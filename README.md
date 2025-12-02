🎨 TinyLink – Frontend (React + Vite + Tailwind)

The TinyLink Frontend is the user interface for the TinyLink URL shortening service.
It provides a clean, modern dashboard where users can:

Create short URLs

View all generated links

Delete links

Check detailed stats (clicks, last clicked)

Redirect to original URLs

Verify backend health

Built using React + Vite for speed and TailwindCSS for styling.

🚀 Features

🧩 Dashboard UI

🔗 Create Short URLs (auto or custom code)

📋 Copy short URL button

📈 Full Link Stats Page

🗑 Delete link feature

🔄 Live data loading

🕒 Error & loading states

📱 Responsive design

⚡ Super-fast rendering using Vite

🛠 Tech Stack

React (Vite)

React Router

TailwindCSS

Axios

ShadCN UI Components

Lucide Icons

📦 Installation
1️⃣ Clone the repo
git clone https://github.com/your-username/tinylink-frontend.git
cd tinylink-frontend

2️⃣ Install dependencies
npm install

🔐 Environment Variables

Create a .env file in the root:

VITE_API_URL=http://localhost:5000


For production:

VITE_API_URL=https://your-backend-url.com

▶ Run the App
Development:
npm run dev


App runs on:

http://localhost:5173

📁 Project Structure
src/
│── components/
│── pages/
│     ├── Dashboard.jsx
│     ├── Stats.jsx
│     ├── HealthCheck.jsx
│── App.jsx
│── main.jsx
│── api/
│     └── axios.js
│── styles/
│── assets/

📡 API Integration
Backend Base URL

All API calls use:

import axios from "../api/axios";

axios.get("/links");
axios.post("/links");
axios.delete(`/links/${code}`);


The Axios instance automatically uses VITE_API_URL.

🧪 Pages Overview
🏠 Dashboard

Create new short URLs

See list of all links

Copy short URL

Navigate to stats page

Delete link

📊 Stats Page

Shows:

Code

Original URL

Short URL

Clicks

Last Clicked time

Back button

If code does not exist → shows:

Code Not Found
Go Back

❤️ Health Check Page

Tests /healthz endpoint.
Displays:

Backend: Running / Down
