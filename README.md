# FlowOps – Internal Collaboration & Workflow Platform

FlowOps is a lightweight internal dashboard built to manage contributors and their submissions in a structured workflow.  
The application demonstrates frontend architecture, authentication, API integration, and clean UI/UX practices.

---

## 🔹 Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected routes
- Secure password hashing

### Dashboard
- Overview of contributors and submissions
- Visual charts for workflow status
- Clean and responsive UI

### Contributors Management
- Add, update, and delete contributors
- Assign roles (Contributor, Researcher, Reviewer)
- Track onboarding status (Invited, Active, Paused)

### Submissions Management
- Create submissions linked to contributors
- Update submission status (Submitted, In Review, Approved, Rejected)
- Delete submissions
- Status-driven workflow tracking

---

## 🔹 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcrypt

---

## 🔹 Project Structure

client/
├── layouts
├── pages
├── services
├── utils
server/
├── controllers
├── models
├── routes
├── middleware

## 🔹 Setup Instructions

### Backend
```bash
cd server
npm install
npm run dev

### Frontend
```bash
cd client
npm install
npm run dev

🔹 Notes

The project is designed with scalability in mind.

API-based architecture allows easy extension for permissions, analytics, and role-based access.

UI focuses on clarity, consistency, and real-world usability.

🔹 Author

Harsh Verma