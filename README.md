# Task Manager - To-Do List Application

A modern, full-stack to-do list application built with React.js frontend and Node.js backend, featuring a clean UI and comprehensive task management capabilities.

## Features

### Core Functionality
- **Add Tasks**: Create new todo items with text input
- **Edit Tasks**: Inline editing with keyboard shortcuts (Enter to save)
- **Delete Tasks**: Remove unwanted tasks permanently
- **Toggle Completion**: Mark tasks as completed/incomplete with visual feedback
- **Input Validation**: Prevents empty or whitespace-only tasks

### User Interface
- **Modern Design**: Clean, minimalist interface with gradient backgrounds
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Visual Feedback**: Color-coded completion states and hover effects
- **Intuitive Icons**: Material Design icons for clear action identification
- **Smooth Animations**: Hover effects and transitions for better UX

### Technical Features
- **Real-time Updates**: Instant UI updates with optimistic rendering
- **Error Handling**: Comprehensive error management with user feedback
- **Focus Management**: Auto-focus and cursor positioning in edit mode
- **Indian Timezone**: Timestamps stored in Asia/Kolkata timezone
- **RESTful API**: Full CRUD operations with MongoDB persistence

## Technology Stack

### Frontend
- **React 19.1.0** - Modern UI library with hooks
- **Tailwind CSS 4.1.10** - Utility-first CSS framework
- **Axios 1.10.0** - HTTP client for API requests
- **React Icons 5.5.0** - Material Design icon library
- **Vite 6.3.5** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for data persistence
- **Mongoose** - MongoDB object modeling library

## Project Structure

```
To-Do-List-final/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx          # Main application component
│   │   ├── index.css        # Tailwind CSS imports
│   │   └── main.jsx         # React application entry point
│   ├── index.html           # HTML template
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
├── backend/                 # Node.js backend API
│   ├── config/
│   │   └── database.js      # MongoDB connection setup
│   ├── models/
│   │   └── todoList.js      # Todo data model with Indian timezone
│   ├── routes/
│   │   └── todoListRoutes.js # API endpoints for CRUD operations
│   ├── server.js            # Express server setup
│   └── package.json         # Backend dependencies
└── README.md               # This documentation file
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with your MongoDB connection string:
   ```env
   MONGO_URI=mongodb://localhost:27017/todolist
   PORT=8000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## API Endpoints

### Base URL: `http://localhost:8000/api/todo`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/`      | Fetch all todos |
| POST   | `/`      | Create new todo |
| PATCH  | `/:id`   | Update todo (text or completion status) |
| DELETE | `/:id`   | Delete todo |

### Request/Response Examples

**Create Todo:**
```json
POST /api/todo
{
  "text": "Complete project documentation"
}
```

**Update Todo:**
```json
PATCH /api/todo/:id
{
  "text": "Updated task description",
  "completed": true
}
```

## Usage Guide

### Adding Tasks
1. Type your task in the input field
2. Click the "+" button or press Enter
3. Task appears in the list below

### Editing Tasks
1. Click the edit icon (pencil) next to any task
2. Modify the text in the input field
3. Press Enter or click the checkmark to save
4. Click the X button to cancel editing

### Managing Tasks
- **Complete**: Click the circular checkbox to mark as done
- **Delete**: Click the trash icon to remove permanently
- **View**: Completed tasks show with strikethrough text

### Keyboard Shortcuts
- **Enter**: Save changes when editing
- **Form Submit**: Add new task when typing in input field

## Database Schema

### Todo Model
```javascript
{
  _id: ObjectId,           // MongoDB unique identifier
  text: String,            // Task description (required)
  completed: Boolean,      // Completion status (default: false)
  createdAt: Date,         // Creation timestamp (IST)
  updatedAt: Date          // Last update timestamp (IST)
}
```

## Development Features

### Code Quality
- **Comprehensive Documentation**: JSDoc comments throughout codebase
- **Error Handling**: Try-catch blocks with specific error messages
- **Input Validation**: Client and server-side validation
- **Clean Code**: Consistent naming and structure

### Performance Optimizations
- **Optimistic Updates**: UI updates before server confirmation
- **Efficient Re-renders**: Proper React state management
- **Minimal API Calls**: Smart state synchronization

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes with proper documentation
4. Test thoroughly
5. Submit a pull request

## Troubleshooting

### Common Issues
- **Connection Error**: Ensure MongoDB is running and connection string is correct
- **Port Conflicts**: Change PORT in .env file if 8000 is occupied
- **Build Errors**: Clear node_modules and reinstall dependencies

### Development Tips
- Use browser developer tools for debugging
- Check console for error messages
- Verify API endpoints with tools like Postman

## License
This project is for educational purposes as part of the Unified Mentor web development program.

## Author
Created as part of the Unified Mentor To-Do List assignment, demonstrating full-stack web development skills with modern technologies.