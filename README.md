# React + Express Web Application

A full-stack web application with a React frontend and Express backend.

## Project Structure

```
videoweb/
├── client/              # React frontend
│   ├── src/
│   │   ├── App.js       # Main app component
│   │   ├── App.css      # App styles
│   │   ├── index.js     # Entry point
│   │   └── index.css    # Global styles
│   ├── public/
│   ├── package.json
│   └── .env             # Environment variables
└── server/              # Express backend
    ├── index.js         # Main server file
    ├── package.json
    └── .env             # Server environment variables
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

### 1. Install Client Dependencies

```bash
cd client
npm install
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

## Running the Application

### Start the Backend Server

```bash
cd server
npm start
```

The server will run on `http://localhost:5000`

### Start the Frontend Application

In a new terminal:

```bash
cd client
npm start
```

The React app will open in your browser at `http://localhost:3000`

## Features

### Frontend (React)
- Counter component with increment/decrement functionality
- Todo list with add/delete features
- Modern UI with gradient background
- Responsive design

### Backend (Express)
- REST API endpoints
- CORS support
- Security headers with Helmet
- Error handling middleware
- Health check endpoint

## API Endpoints

- `GET /api/health` - Check server status
- `GET /api/data` - Get sample data
- `POST /api/data` - Create new data

## Environment Variables

### Client (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Server (.env)
```
PORT=5000
NODE_ENV=development
```

## Available Scripts

### Client
- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests

### Server
- `npm start` - Start the server

## Technologies Used

- **Frontend:** React, React Router, Axios, CSS3
- **Backend:** Express.js, Cors, Helmet, Dotenv
- **Additional:** Multer, JWT, MongoDB (Mongoose), Bcrypt

## License

ISC
