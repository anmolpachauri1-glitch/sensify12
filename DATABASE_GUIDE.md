# Sensify Database Guide

## Overview
Your Sensify website now includes a complete client-side database system using localStorage. All data is stored locally in your browser and persists across sessions.

## Database Structure

### 1. Users Database
**Storage Key:** `users`
- Stores all registered user accounts
- Each user contains:
  - `id`: Unique identifier
  - `name`: User's full name
  - `email`: User's email address
  - `password`: User's password
  - `registeredAt`: Registration timestamp

### 2. Admins Database
**Storage Key:** `admins`
- Stores admin accounts
- **Default Admin Credentials:**
  - Email: `admin@sensify.com`
  - Password: `admin123`
  - Admin Code: `SENSIFY2024`
- Each admin contains:
  - `email`: Admin email
  - `password`: Admin password
  - `adminCode`: Admin access code
  - `name`: Admin name

### 3. Contacts Database
**Storage Key:** `contacts`
- Stores all contact form submissions
- Each contact contains:
  - `id`: Unique identifier
  - `firstName`: Contact's first name
  - `lastName`: Contact's last name
  - `email`: Contact's email
  - `subject`: Message subject
  - `message`: Message content
  - `submittedAt`: Submission timestamp

### 4. Dashboard Data
**Storage Key:** `dashboardData`
- Stores dashboard metrics and chart data
- Contains:
  - `consumption`: Hourly consumption data
  - `prediction`: Weekly consumption data
  - `metrics`: Power usage metrics

### 5. Current User
**Storage Key:** `currentUser`
- Stores currently logged-in user
- Contains:
  - `email`: User's email
  - `name`: User's name
  - `role`: User role (user/admin)

## How It Works

### User Registration
1. User fills out registration form
2. System checks if email already exists
3. If new, user is added to `users` database
4. User is redirected to login

### User Login
1. User enters email and password
2. System checks credentials against `users` database
3. If valid, current user is set in `currentUser`
4. User is redirected to dashboard

### Admin Login
1. Admin enters email, password, and admin code
2. System checks credentials against `admins` database
3. If valid, current user is set as admin
4. Admin is redirected to dashboard

### Contact Form
1. User submits contact form
2. Data is saved to `contacts` database
3. User receives success notification

### Dashboard
1. Loads user info from `currentUser`
2. Loads chart data from `dashboardData`
3. Displays personalized content

## Accessing the Database

You can view and manage the database using your browser's Developer Tools:

1. Open your website
2. Press `F12` to open Developer Tools
3. Go to **Application** tab
4. Expand **Local Storage**
5. Click on your website's URL
6. You'll see all database keys and values

## Viewing Stored Data

To view the registered users:
```javascript
console.log(JSON.parse(localStorage.getItem('users')));
```

To view contact submissions:
```javascript
console.log(JSON.parse(localStorage.getItem('contacts')));
```

To view current user:
```javascript
console.log(JSON.parse(localStorage.getItem('currentUser')));
```

## Default Credentials

### Admin Access
- **Email:** admin@sensify.com
- **Password:** admin123
- **Admin Code:** SENSIFY2024

## Data Persistence

All data is stored in your browser's localStorage, which means:
- ✅ Data persists even after closing the browser
- ✅ Data is specific to each browser
- ✅ Data is stored locally (no server required)
- ⚠️ Clearing browser data will delete all stored information

## Security Notes

⚠️ **Important:** This is a client-side database for demonstration purposes. In a production environment:
- Passwords should be hashed
- Authentication should use secure tokens
- Data should be encrypted
- Server-side validation is necessary


