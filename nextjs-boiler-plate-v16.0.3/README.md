# WorkFlow HRMS

WorkFlow is a modern, responsive, and feature-rich Human Resources Management System (HRMS) built with Next.js 16, Redux Toolkit, and Tailwind CSS. It features a completely dynamic UI tailored to different organizational roles (Employee, Manager, HR Specialist, and System Administrator).

## ✅ Project Status: Complete
The application frontend is fully functioning with simulated data powered by Redux state management. All 15 dashboard modules are complete:
- Dashboard
- Attendance
- Leave Management
- Payroll & Compliance
- Documents
- Expenses
- Performance & Goals
- Contributions
- Training & Learning
- Recognition
- Team Management
- Recruitment
- Analytics
- Announcements
- HR Copilot (AI Assistant)

## 🚀 Getting Started

### 1. Install Dependencies
Make sure you are in the project root directory and run:
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Open the Application
Open your browser and navigate to:
[http://localhost:3000](http://localhost:3000)

---

## 🔐 How to Login & Switch Roles

### Initial Login
If you are redirected to the `/login` page, you can use the default administrator credentials to enter the application:
- **Email:** `admin@example.com`
- **Password:** `Admin123!`

### Switching Roles (Testing Different Views)
You do **not** need to log out and log back in to test different roles. We have built a rapid **Role Switcher** directly into the application UI for testing purposes.

1. Look at the **top right corner** of the header where your Avatar and Name are displayed.
2. Click on the **User Profile / Dropdown** button.
3. Under the "Switch Role" menu, you can instantly swap between:
   - **Employee** (Sarah Johnson)
   - **Manager** (Michael Chen)
   - **HR Specialist** (Priya Sharma)
   - **Admin** (David Williams)
   - **New Joiner** (Alex Rivera - triggers the Onboarding flow)

When you switch roles, the side navigation menu and bottom mobile navigation will automatically update to show only the modules that the selected role is authorized to see (e.g., only HR and Admin can see the Recruitment module).

### Logging Out
To completely sign out of the application:
1. Click the **User Profile / Dropdown** button in the top right.
2. Click **Sign Out** at the bottom of the menu (marked in red).

---

## 🛠 Tech Stack Overview
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS & Vanilla CSS design system (`globals.css`)
- **State Management**: Redux Toolkit (HRMS Slice & Auth Slice)
- **Icons**: Lucide React
- **API Simulation**: Local data stores loaded directly into Redux for instantaneous frontend interactions without requiring a backend to run.
