# College Placement Portal

A full-featured **React + Node.js** web application that helps colleges manage their placement drives. It provides separate portals for **Students** and **Placement Cell (Teachers)** with company listings, application tracking, and a complete placement preparation module.

**Frontend:** React 19 | **Backend:** Node.js + Express | **Database:** JSON file storage (no database installation needed)

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [How to Run the App Locally (Step by Step)](#how-to-run-the-app-locally-step-by-step)
3. [Login Credentials](#login-credentials)
4. [All Features Explained](#all-features-explained)
5. [Backend API Endpoints](#backend-api-endpoints)
6. [Project Structure](#project-structure)
7. [Tech Stack](#tech-stack)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before running this project, you need **Node.js** installed on your computer.

### Step 1: Check if Node.js is already installed

Open **Command Prompt** (search "cmd" in Windows Start menu) and type:

```bash
node --version
npm --version
```

If both commands show a version number (e.g., `v18.17.0` and `9.6.7`), you are good to go. Skip to the next section.

### Step 2: Install Node.js (if not installed)

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** version (recommended)
3. Run the installer and follow the steps (click Next, Next, Finish)
4. After installation, **close and reopen** Command Prompt
5. Run `node --version` again to confirm it is installed

---

## How to Run the App Locally (Step by Step)

### Step 1: Open Command Prompt / Terminal

- On **Windows**: Press `Win + R`, type `cmd`, press Enter
- Or search "Command Prompt" in the Start menu

### Step 2: Navigate to the project folder

Type the following command (change the path to match where your project is saved):

```bash
cd C:\Users\YourUsername\Downloads\college-placement
```

### Step 3: Install all dependencies

Run this command (only needed the first time, or after downloading the project fresh):

```bash
npm install
```

This will download all the required packages. Wait until it finishes (it may take 2-5 minutes).

### Step 4: Start the app (Backend + Frontend together)

```bash
npm run dev
```

This single command starts **both** the backend server (port 5000) and the frontend (port 3001) at the same time.

### Step 5: Open in browser

After a few seconds, your browser will automatically open with the app. If it doesn't, open your browser manually and go to:

```
http://localhost:3001
```

### Step 6: Stop the app

When you are done, go back to the Command Prompt and press `Ctrl + C` to stop both servers.

---

### Alternative: Run Backend and Frontend Separately

If `npm run dev` doesn't work, you can run them in two separate terminals:

**Terminal 1 (Backend):**
```bash
cd college-placement
npm run server
```

**Terminal 2 (Frontend):**
```bash
cd college-placement
npm start
```

---

## Login Credentials

The app has two types of users. Use the credentials below to log in:

| User Type | Email | Password |
|-----------|-------|----------|
| **Student** | student@gmail.com | 12345 |
| **Teacher (Placement Cell)** | teacher@gmail.com | 54321 |

You can also **register new students** from the Registration page after logging in.

---

## All Features Explained

### 1. Login Page

- The first page that appears when you open the app
- Two login boxes side by side: **Student Login** and **Placement Cell (Teacher) Login**
- **Connected to backend** - credentials are verified by the server
- Students and Teachers see different dashboards and navigation menus after logging in

### 2. Home Page (Student View)

- **Hero Section** - A large banner with a welcome message and a "Get Started" button that takes you to the Registration page
- **About Section** - Brief description of the college placement cell and its mission
- **Why Choose Us** - Three feature cards highlighting: Top Companies, Real-time Updates, and Easy Registration

### 3. Student Registration

- A form where new students can register with: Full Name, Email, Password, Course, Roll Number, Phone Number, LinkedIn Profile
- **Connected to backend** - new students are saved to the server and can log in immediately after registering
- Shows success/error messages (e.g., if email already exists)

### 4. Company Listings

- **Fetched from the backend server** - company data is loaded from the API
- Each company card shows: Company logo, Company name, Job roles, Salary package, "Apply Now" button
- Currently lists: **Google, Microsoft, TCS, Infosys, Amazon**

### 5. Apply to a Company

- **Connected to backend** - clicking "Apply Now" sends an application to the server
- Shows company-specific information: Role, Location, Eligibility, Deadline, Description
- Prevents duplicate applications (if you already applied to a company, it tells you)
- Application status starts as "Pending"

### 6. Student Dashboard

- **Data loaded from the backend** - shows real applications and their statuses
- **Progress Bar** - Shows selection rate (selected / total applied)
- **Applied Companies Table** - All companies the student applied to with status (Selected/Pending/Rejected)
- **Upcoming Drives** - Cards showing upcoming campus placement drives

### 7. Teacher / Placement Cell Dashboard

- **All data from the backend** - real student applications loaded from the server
- **Stats Cards** - Counts of: Students Placed (green), Pending (orange), Rejected (red), Total Applications (blue)
- **Filter Buttons** - Filter the student list by status
- **Student Applications Table** - Shows all applications with columns: Name, Email, Company, Role, Status, Action
- **Status changes are saved to the backend** - Teachers can change status and it persists across page refreshes
- **Upcoming Placement Drives** - Cards showing scheduled company visits

### 8. Placement Preparation Hub

The Preparation page is a central hub with four categories:

#### 8a. Aptitude Section
6 topics, each with its own MCQ page:
- **Arithmetic** - Mental math, speed/distance, profit/loss, ages, time & work
- **Data Interpretation** - Percentages, pie charts, bar graphs, ratios, averages
- **Verbal Ability** - Synonyms, antonyms, grammar, idioms
- **Logical Reasoning** - Number series, syllogisms, odd one out, coding-decoding
- **Verbal Reasoning** - Syllogisms, logical order, blood relations
- **Non-verbal Reasoning** - Patterns, mirror images, cubes, Fibonacci

#### 8b. Technical Interview Questions
8 MCQs covering: Time complexity, Data structures, SQL, OOP, Sorting, Networking

#### 8c. HR Interview Preparation
7 commonly asked HR questions with expandable Tips and Sample Answers

#### 8d. Previous Year Placement Questions
Company-wise question bank (TCS, Infosys, Wipro, Google) with tab switching

### 9. Contact Page

- **Contact Form** - Fields for Name, Email, and Message
- **Connected to backend** - messages are saved to the server
- **Student Testimonials** - 3 testimonial cards from placed students

### 10. Navigation Bar

- **Student view**: Home, Companies, Students, Contact, Preparation, Logout
- **Teacher view**: Dashboard, Companies, Contact, Logout

### 11. Logout

- Clears all session data from the browser
- Redirects to the Login page after 1.5 seconds

---

## Backend API Endpoints

The backend runs on `http://localhost:5000` and provides these APIs:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login with email, password, and userType |
| POST | `/api/auth/register` | Register a new student account |
| GET | `/api/companies` | Get all company listings |
| GET | `/api/companies/:name` | Get details of a specific company |
| GET | `/api/applications` | Get all applications (teacher) |
| GET | `/api/applications?studentEmail=x` | Get applications for a specific student |
| POST | `/api/applications` | Submit a new application |
| PATCH | `/api/applications/:id` | Update application status (teacher) |
| GET | `/api/drives` | Get all upcoming placement drives |
| POST | `/api/contacts` | Submit a contact form message |
| GET | `/api` | Health check - verify server is running |

---

## Project Structure

```
college-placement/
├── server/                          # BACKEND (Node.js + Express)
│   ├── index.js                     # Express server entry point (port 5000)
│   ├── routes/                      # API route handlers
│   │   ├── auth.js                  # Login & Registration APIs
│   │   ├── companies.js             # Company listing APIs
│   │   ├── applications.js          # Application submit & tracking APIs
│   │   ├── drives.js                # Upcoming drives API
│   │   └── contacts.js              # Contact form API
│   └── data/                        # JSON file database
│       ├── users.json               # Student & teacher accounts
│       ├── companies.json           # Company details
│       ├── applications.json        # Student applications
│       ├── drives.json              # Upcoming placement drives
│       └── contacts.json            # Contact form submissions
├── public/                          # Static files
│   ├── index.html                   # Main HTML file
│   └── favicon.ico                  # Browser tab icon
├── src/                             # FRONTEND (React)
│   ├── components/                  # All React components
│   │   ├── Login.jsx                # Student & Teacher login page
│   │   ├── Home.jsx                 # Landing/home page
│   │   ├── Header.jsx               # Top navigation bar
│   │   ├── Footer.jsx               # Bottom footer
│   │   ├── Registration.jsx         # Student registration form
│   │   ├── Companies.jsx            # Company listings grid
│   │   ├── ApplyNow.jsx             # Individual company apply page
│   │   ├── Students.jsx             # Student dashboard
│   │   ├── TeacherDashboard.jsx     # Teacher/Placement Cell dashboard
│   │   ├── Preparation.jsx          # Preparation hub (4 categories)
│   │   ├── Aptitude.jsx             # Aptitude topics list
│   │   ├── Arithmetic.jsx           # Arithmetic MCQs
│   │   ├── DataInterpretation.jsx   # Data Interpretation MCQs
│   │   ├── VerbalAbility.jsx        # Verbal Ability MCQs
│   │   ├── LogicalReasoning.jsx     # Logical Reasoning MCQs
│   │   ├── VerbalReasoning.jsx      # Verbal Reasoning MCQs
│   │   ├── NonverbalReasoning.jsx   # Non-verbal Reasoning MCQs
│   │   ├── Technical.jsx            # Technical interview MCQs
│   │   ├── HRQuestions.jsx          # HR interview Q&A with tips
│   │   ├── PreviousYearQuestions.jsx# Company-wise past year questions
│   │   ├── Contact.jsx              # Contact form & testimonials
│   │   └── Logout.jsx               # Logout handler
│   ├── App.js                       # Main app file with all routes
│   ├── App.css                      # All CSS styles
│   ├── index.js                     # React entry point
│   └── index.css                    # Global base styles
├── .env                             # Environment config (port setting)
├── package.json                     # Dependencies and scripts
└── README.md                        # This file
```

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Frontend UI framework |
| **Node.js + Express** | Backend server |
| **JSON Files** | Data storage (no database needed) |
| **React Router DOM** | Page navigation and routing |
| **React Toastify** | Toast notification popups |
| **CORS** | Cross-origin request handling |
| **Concurrently** | Run backend + frontend together |
| **CSS** | Custom styling (no Bootstrap or Tailwind) |

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts both backend (port 5000) and frontend (port 3001) together |
| `npm start` | Starts only the React frontend (port 3001) |
| `npm run server` | Starts only the backend server (port 5000) |
| `npm run build` | Builds the React app for production |
| `npm test` | Runs the test suite |

---

## Troubleshooting

### "npm is not recognized" error
Node.js is not installed. Follow the Prerequisites section above.

### App doesn't open in the browser
Manually open your browser and go to `http://localhost:3001`

### "Server error" messages in the app
The backend is not running. Make sure you use `npm run dev` (not `npm start`) to start both servers.

### Port 3001 or 5000 is already busy
- For frontend: Open `.env` file and change `PORT=3001` to another number (e.g., `PORT=3002`)
- For backend: Set `BACKEND_PORT=5001` in the `.env` file

### Login not working
Make sure you are using the exact credentials:
- Student: `student@gmail.com` / `12345`
- Teacher: `teacher@gmail.com` / `54321`

### Stuck on "Starting the development server..."
Wait 30-60 seconds. First startup takes longer. If stuck, try:
```bash
npm install
npm run dev
```

---

## How the Backend Works (Simple Explanation)

1. The **backend server** (Express.js) runs on port 5000
2. It reads/writes data from **JSON files** in the `server/data/` folder
3. The **React frontend** makes API calls (using `fetch`) to the backend
4. The `proxy` setting in `package.json` automatically forwards `/api/*` requests from the frontend (port 3001) to the backend (port 5000)
5. When a student registers, their data is saved in `server/data/users.json`
6. When a student applies to a company, it's saved in `server/data/applications.json`
7. When a teacher changes application status, it's updated in the same file

This means **all data persists** even after refreshing the page or restarting the server.

---

## Notes

- This project uses **JSON files as a database** for simplicity. No MongoDB/MySQL installation is needed.
- Passwords are stored in plain text (this is a school project, not production).
- The `proxy` setting only works in development mode (`npm run dev`).
- All preparation questions (aptitude, technical, HR, previous year) are frontend-only and do not need the backend.
