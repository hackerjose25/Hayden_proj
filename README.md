# Campus 360

A full-stack campus service portal built with Node.js, Express, MongoDB (Mongoose), and vanilla HTML/CSS/JS. It unifies student requests, lab bookings, leave approvals, class timetables, and a CGPA calculator across **Student**, **HOD**, and **Admin** portals.

---

## Features

- **Role-Based Portals & Sample Auth**
  - Separate login pages for **Student** (`login.html` / `register.html`), **HOD** (`hod-login.html`), and **Admin** (`admin-login.html`).
  - Sample authentication accepts any **Name** and **Email** with password `1234`.
- **Student Portal**
  - **Dashboard** (`student-dashboard.html`) with live request stats and lab booking calendar.
  - **Raise Complaint** (`complaint.html`), **Lab Booking** (`lab-booking.html`), **Leave / OD Request** (`leave.html`), and **Track Requests** (`track.html`).
  - **CGPA Calculator** (`cgpa-calculator.html`) for subject-wise SGPA, cumulative CGPA, and estimated percentage (`CGPA × 9.5`), persisted in `localStorage`.
  - **Class Timetable** (`timetable.html`) — read-only weekly schedule filtered by Department and Semester.
- **HOD Portal**
  - Manage department leaves (`hod-leaves.html`), complaints (`hod-complaints.html`), and lab bookings (`hod-lab-bookings.html`).
  - **Timetable Editor** (`hod-timetable.html`) — add, update, or delete weekly class slots by Department and Semester.
- **Admin Portal**
  - Overview dashboard (`admin-dashboard.html`) and management views for complaints, lab bookings, and leave requests.
- **AI Assistant**
  - Integrated campus chatbot (`/api/chatbot`) supporting Gemini / Ollama configuration.

---

## Prerequisites

- **Node.js** (v18+ recommended; `package.json` targets `24.x`)
- **npm**
- **MongoDB Atlas** connection string (optional for local testing — timetable and sample auth also include fallback behavior when `MONGO_URI` is not set)

---

## Setup & Installation

1. **Clone or open the project directory:**
   ```bash
   cd Smart_Campus
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret_key

   # Optional (for AI chatbot)
   GEMINI_API_KEY=your_gemini_api_key
   OLLAMA_URL=http://localhost:11434
   OLLAMA_MODEL=llama3
   ```

---

## Running the App

- **Production mode:**
  ```bash
  npm start
  ```

- **Development mode (auto-reload with nodemon):**
  ```bash
  npm run dev
  ```

Once running, open your browser and visit:
```
http://localhost:5000
```

---

## Demo Login Credentials

All portals use sample authentication:

| Portal | URL | Name & Email | Password |
| :--- | :--- | :--- | :--- |
| **Student** | `/login.html` | Any name & email | `1234` |
| **HOD** | `/hod-login.html` | Any name & email | `1234` |
| **Admin** | `/admin-login.html` | Any name & email | `1234` |

---

## Project Structure

```text
Smart_Campus/
├── public/                  # Static frontend HTML, CSS, JS, and images
│   ├── css/                 # Portal and chatbot stylesheets
│   ├── js/                  # Calendar, mobile nav, auth, CGPA, timetable scripts
│   ├── index.html           # Landing page
│   ├── login.html           # Student login
│   ├── hod-login.html       # HOD login
│   ├── admin-login.html     # Admin login
│   ├── cgpa-calculator.html # Student CGPA calculator
│   ├── timetable.html       # Student read-only timetable
│   └── hod-timetable.html   # HOD editable timetable
├── server/
│   ├── config/db.js         # MongoDB connection
│   ├── models/              # Mongoose schemas (User, Complaint, LabBooking, Leave, Timetable)
│   ├── routes/              # Express API routes
│   └── server.js            # Express app entry point
├── package.json
└── vercel.json              # Vercel deployment config
```
