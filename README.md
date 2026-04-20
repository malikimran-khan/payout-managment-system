# Attendance Management System

**Project Overview**
The Attendance Management System is a comprehensive web application designed to streamline the process of tracking and managing employee attendance. Built using the MERN stack (MongoDB, Express.js, React.js, and Node.js), this platform provides a robust solution for organizational management, ensuring secure access and efficient data handling for both employees and administrators.

**Features / Functionality**
* **Secure Authentication**: Implementation of JSON Web Tokens (JWT) and Bcrypt encryption for secure user login and password protection.
* **OTP Verification**: Email-based One-Time Password (OTP) system during registration to ensure valid user identities.
* **Admin Verification**: Manual approval workflow where administrators verify employee accounts and assign salaries before granting system access.
* **Attendance Logging**: Real-time tracking of employee check-ins and check-outs with automated date and time stamps.
* **Dashboard Management**: Interactive dashboards for employees to view their status and for administrators to manage the workforce.
* **Announcements and Events**: Integrated system for broadcasting company news and scheduling corporate events.
* **Responsive Interface**: A modern, fluid user interface built with Tailwind CSS and Framer Motion for a premium user experience.

**Installation & Setup**

**Prerequisites**
* Node.js installed on your local machine
* MongoDB database (local or Atlas)
* Git for version control

**Step 1: Clone the Repository**
```bash
git clone <repository-url>
cd attendence-system
```

**Step 2: Backend Configuration**
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a **.env** file in the server directory and add the required environment variables (see the Environment Variables section below).

**Step 3: Frontend Configuration**
1. Navigate to the client directory:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

**Step 4: Running the Application**
1. Start the backend server:
   ```bash
   # From the server directory
   npm run dev
   ```
2. Start the frontend application:
   ```bash
   # From the client directory
   npm run dev
   ```

**Usage Guide**
* **Employee Registration**: New users can sign up using their email. They must verify their identity using the OTP sent to their email address.
* **Account Activation**: After OTP verification, accounts remain inactive until an administrator manually verifies the user and assigns a salary.
* **Logging Attendance**: Once verified, employees can log in to check in and out, which automatically updates the central attendance record.
* **Administrative Controls**: Administrators can manage employee records, post announcements, and create company events through the dedicated owner/admin interface.

**Environment Variables**
Create a **.env** file in the **server** directory with the following variables:

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| **MONGO_URI** | MongoDB connection string | mongodb+srv://user:pass@cluster.mongodb.net/db |
| **PORT** | Port number for the backend server | 5000 |
| **EMAIL_USER** | Gmail address for sending OTPs | example@gmail.com |
| **EMAIL_PASS** | Gmail App Password | abcd efgh ijkl mnop |
| **JWT_SECRET** | Secret key for JWT encryption | your_super_secret_key_here |

**Project Structure**
* **client/**: Contains the React frontend application, including components, assets, and styling.
* **server/**: Contains the Node.js/Express backend, including database models, API routes, and controllers.
* **server/models/**: Mongoose schemas for Employees, Attendance, Announcements, and Events.
* **server/routes/**: API endpoint definitions for different system modules.
* **client/src/components/**: Reusable UI components for the dashboard, navigation, and user forms.
