# Personal Finance Management (PFM)

A full-stack web application for managing personal finances, including income, expenses, budgets, and investments. Built with React and Node.js, this application helps users track their financial activities and make informed decisions about their money.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)

## Features

- **User Authentication**: Secure user registration and login with JWT tokens
- **Income Tracking**: Record and manage various income sources
- **Expense Management**: Track and categorize expenses
- **Budget Planning**: Set and monitor budgets
- **Investment Tracking**: Keep track of investments and returns
- **Dashboard**: Visual overview of financial data with charts and analytics
- **Protected Routes**: Secure access to financial data
- **Error Handling**: Comprehensive error handling and validation

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **Morgan** - HTTP request logger
- **Nodemon** - Development hot reload

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Chart.js** - Data visualization
- **JWT Decode** - Token parsing

## Project Structure

```
PFM/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── expenseController.js
│   │   ├── incomeController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── budgetModel.js
│   │   ├── expenseModel.js
│   │   ├── incomeModel.js
│   │   ├── investmentModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── expenseRoutes.js
│   │   ├── incomeRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── test/
│   │   ├── authTest.js
│   │   └── sendExpenseTest.js
│   ├── server.js              # Main server file
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js         # Axios API configuration
│   │   ├── components/
│   │   │   ├── AddTransactionModel.jsx
│   │   │   ├── ExpenseList.jsx
│   │   │   ├── IncomeList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   NODE_ENV=development
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the frontend directory (if needed):
   ```
   VITE_API_URL=http://localhost:5000
   ```

## Running the Application

### Development Mode

#### Start Backend
```bash
cd backend
npm run dev
```
The backend server will run on `http://localhost:5000`

#### Start Frontend
In a new terminal:
```bash
cd frontend
npm run dev
```
The frontend application will run on `http://localhost:5173` (or another port if 5173 is in use)

### Production Mode

#### Build and Run Backend
```bash
cd backend
npm start
```

#### Build and Run Frontend
```bash
cd frontend
npm run build
npm run preview
```

## API Endpoints

### User Routes
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)

### Income Routes
- `GET /api/income` - Get all income records
- `POST /api/income` - Create new income record
- `PUT /api/income/:id` - Update income record
- `DELETE /api/income/:id` - Delete income record

### Expense Routes
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create new expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

## Configuration

### Environment Variables

**Backend (.env)**
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

**Frontend (.env)**
- `VITE_API_URL` - Backend API base URL

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

---

For more information or issues, please create an issue in the repository.
