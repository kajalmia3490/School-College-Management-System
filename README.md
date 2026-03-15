# 🎓 School / College Management System

A modern **School & College Management System** built with **React.js**.
This application provides a centralized platform to manage academic activities such as **students, teachers, attendance, fees, results, notices, timetable, and notifications**.

The system supports multiple user roles including **Admin, Teacher, Student, and Parent**, each with role-specific navigation and features.

---

# 📌 Features

## 1. Multi-Role Authentication

Users can log in using different roles:

* **Admin**
* **Teacher**
* **Student**
* **Parent**

Each role has **custom navigation menus and permissions**.

---

# 🧑‍💼 Admin Panel

Admin has full control over the system.

### Admin Capabilities

* Dashboard Overview
* Manage Students
* Manage Teachers
* Manage Classes
* Attendance Management
* Fee Collection
* Result Management
* Publish Notices
* Manage Timetable
* View Notifications

---

# 👨‍🏫 Teacher Panel

Teachers can manage academic records.

### Teacher Features

* Dashboard Overview
* Take Attendance
* Upload Results
* Publish Notices
* View Timetable
* Receive Notifications

---

# 🎓 Student Panel

Students can track their academic progress.

### Student Features

* Dashboard Overview
* View Attendance
* View Results
* View Notices
* View Timetable
* Notifications

---

# 👨‍👩‍👧 Parent Panel

Parents can monitor their child's academic activity.

### Parent Features

* Dashboard Overview
* Child Attendance
* Child Results
* Fee Status
* Notices
* Notifications

---

# 🔔 Smart Notification System

The application includes a **real-time toast notification system** that alerts users when important actions occur.

### Notification Examples

| Action            | Notification                 |
| ----------------- | ---------------------------- |
| Attendance Saved  | Shows absent / late students |
| New Notice Posted | Displays priority            |
| Fee Collected     | Confirms payment             |
| Student Added     | Displays student name        |
| Teacher Added     | Displays teacher subject     |
| Result Published  | Shows exam and class         |

Notifications automatically disappear after **5 seconds**.

---

# 🌙 Dark Mode Support

The application includes a **built-in dark theme**.

Users can toggle between:

* 🌙 Dark Mode
* ☀️ Light Mode

The UI dynamically updates colors and scrollbars based on the selected theme.

---

# 📚 Core Modules

## Dashboard

Displays a quick overview of system statistics.

---

## Students Management

Admin can:

* Add Student
* Delete Student
* View Student Records

---

## Teachers Management

Admin can:

* Add Teacher
* Manage teacher information
* Assign subjects

---

## Attendance Module

Teachers/Admin can:

* Mark attendance
* Track **Absent / Late / Present**
* Save daily records

---

## Fees Management

Admin can:

* Add fee records
* Collect payments
* Track fee status

---

## Results Management

Teachers/Admin can:

* Add exam results
* View student academic performance

---

## Notices Board

Admins and Teachers can:

* Post announcements
* Set notice priority
* Target audience

---

## Timetable Management

Admins can:

* Create class schedules
* Update timetable

---

# 🔔 Notifications Center

All system events appear inside a **Notifications Page**.

Features include:

* Mark individual notifications as read
* Mark all notifications as read
* Navigate to related module

---

# 🧠 Application Architecture

The application uses **React Hooks and Context API**.

### Main State Management

| Hook          | Purpose              |
| ------------- | -------------------- |
| `useState`    | Manage UI state      |
| `useReducer`  | Manage system data   |
| `useCallback` | Optimize functions   |
| Context API   | Global state sharing |

---

# 🏗 Application Structure

```
src/
│
├── components/
│   ├── Sidebar
│   ├── TopBar
│   ├── ToastContainer
│
├── pages/
│   ├── Dashboard
│   ├── StudentsPage
│   ├── TeachersPage
│   ├── AttendancePage
│   ├── FeesPage
│   ├── ResultsPage
│   ├── NoticesPage
│   ├── TimetablePage
│   └── NotificationsPage
│
├── reducers/
│   └── dataReducer
│
├── context/
│   ├── ThemeCtx
│   ├── DataCtx
│   ├── NavCtx
│   └── NotifCtx
```

---

# 📱 Responsive Design

The system is fully **mobile responsive**.

Features include:

* Mobile sidebar navigation
* Responsive dashboard layout
* Adaptive UI for tablets and phones

---

# 🎨 UI Technology

The UI is built using:

* React.js
* Modern CSS
* Responsive layout
* Smooth animations
* Toast notification system

---

# ⚡ Performance Optimizations

The app uses:

* `useCallback` for optimized functions
* Context separation
* Lightweight reducer state management

---

# 🚀 Future Improvements

Planned features:

* Database integration (MongoDB / MySQL)
* API backend (Node.js / Express)
* Real-time notifications (WebSocket)
* SMS notifications for parents
* Report generation (PDF)
* Student ID cards
* Online exam system

---

# 🧑‍💻 Developer

Developed as a **School / College Digital Management Platform** for modern educational institutions.

Technology Stack:

* React.js
* JavaScript
* Context API
* CSS

---

# 📄 License

This project is for **educational and institutional use**.

---

# ⭐ Summary

This **School / College Management System** simplifies academic administration by providing a **centralized, modern, and responsive platform** to manage students, teachers, academic records, and communication.

---
