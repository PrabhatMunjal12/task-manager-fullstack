# Task Manager - Full Stack Application

A modern, fully responsive Task Manager application designed to evaluate
full-stack development skills. This project showcases both frontend and backend
fundamentals with clean code structure, proper error handling, and user-friendly
interface.

## 📁 Repository

This repository contains the complete source code for the feature:

- `backend/` — Express API server and MongoDB integration
- `frontend/` — React UI with API integration

## 🎯 Features

### Core Features

- ✅ **Create Tasks** - Add new tasks with a simple form
- ✅ **View Tasks** - Display all tasks in an organized list
- ✅ **Mark Complete** - Toggle task completion status with a checkbox
- ✅ **Edit Tasks** - Update task titles inline
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Filter Tasks** - View all, active, or completed tasks
- ✅ **Real-time Statistics** - Track total, active, and completed task counts

### Additional Features

- 📱 **Fully Responsive Design** - Works seamlessly on desktop, tablet, and
  mobile
- 🎨 **Modern UI** - Clean, professional interface with gradient design
- ⚡ **State Management** - Efficient React hooks for state handling
- 🔄 **API Integration** - Clean REST API communication
- ⚠️ **Error Handling** - User-friendly error messages and loading states
- 💾 **Data Persistence** - Tasks persist with MongoDB database

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI library with functional components and hooks
- **Axios** - HTTP client for API communication
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **ES6+ Features** - Modern JavaScript (import/export, async/await,
  destructuring)

### Backend (MERN Stack)

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **Mongoose** - Schema validation and database abstraction
- **ES6 Modules** - Modern import/export syntax
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

## 📦 Project Structure

```
fullstack/
│
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── models/
│   │   └── Task.js            # Mongoose Task schema
│   ├── controllers/
│   │   └── taskController.js  # All route handlers (CRUD operations)
│   ├── routes/
│   │   └── taskRoutes.js      # Route definitions
│   ├── server.js              # Main Express server
│   ├── package.json           # Backend dependencies (MongoDB, Mongoose, etc.)
│   ├── .env                   # Environment variables (MongoDB URI)
│   ├── .env.example           # Example environment file
│   └── .gitignore             # Git ignore rules
│
├── frontend/
│   ├── public/
│   │   └── index.html         # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js    # Add task form component
│   │   │   ├── TaskList.js    # Tasks list container
│   │   │   ├── TaskItem.js    # Individual task component
│   │   │   ├── FilterButtons.js # Filter controls
│   │   │   └── *.css          # Component styles
│   │   ├── App.js             # Main app component
│   │   ├── index.js           # React entry point
│   │   ├── index.css          # Global styles
│   │   ├── App.css            # App styles
│   │   └── .env               # Environment variables
│   ├── package.json           # Frontend dependencies
│   ├── .gitignore             # Git ignore rules
│
├── MERN_SETUP.md              # MERN stack setup guide
├── README.md                  # This file
└── QUICK_START.md             # Quick start guide
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Backend Setup

1. **Install MongoDB** (Choose one option from MERN_SETUP.md):
   - Local MongoDB
   - MongoDB Atlas (Cloud)

2. Navigate to the backend directory:

```bash
cd backend
```

3. Install dependencies:

```bash
npm install
```

4. Configure MongoDB connection in `.env`:

```
MONGODB_URI=mongodb://localhost:27017/task-manager
PORT=5000
NODE_ENV=development
```

5. Start the server:

```bash
npm start
```

The backend server will run on `http://localhost:5000` connected to MongoDB.

⚠️ **Important**: For detailed MongoDB setup instructions, see
[MERN_SETUP.md](./MERN_SETUP.md)

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## 📋 API Documentation (MERN Stack)

### Base URL

- Development: `http://localhost:5000/api`

### Controller Location

All route handlers are organized in a single controller file:

- **`backend/controllers/taskController.js`** - Contains all CRUD operations and
  additional features

### Core Endpoints

#### GET /api/tasks

Returns all tasks from MongoDB

**Response:**

```json
{
    "success": true,
    "count": 1,
    "data": [
        {
            "_id": "507f1f77bcf86cd799439011",
            "title": "Task title",
            "completed": false,
            "description": "Task description",
            "priority": "medium",
            "createdAt": "2024-04-10T10:30:00.000Z",
            "updatedAt": "2024-04-10T10:30:00.000Z"
        }
    ]
}
```

#### GET /api/tasks/:id

Get a single task by MongoDB ID

**Response:**

```json
{
    "success": true,
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Task title",
        "completed": false,
        "description": "Task description",
        "priority": "medium",
        "createdAt": "2024-04-10T10:30:00.000Z",
        "updatedAt": "2024-04-10T10:30:00.000Z"
    }
}
```

#### POST /api/tasks

Create a new task

**Request:**

```json
{
    "title": "New task",
    "description": "Task description (optional)",
    "priority": "high"
}
```

**Response:**

```json
{
    "success": true,
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "New task",
        "completed": false,
        "description": "Task description (optional)",
        "priority": "high",
        "createdAt": "2024-04-10T10:30:00.000Z",
        "updatedAt": "2024-04-10T10:30:00.000Z"
    },
    "message": "Task created successfully"
}
```

#### PATCH /api/tasks/:id

Update task (status, title, description, or priority)

**Request:**

```json
{
    "completed": true,
    "title": "Updated title (optional)",
    "description": "Updated description (optional)",
    "priority": "high"
}
```

**Response:**

```json
{
    "success": true,
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Updated title",
        "completed": true,
        "description": "Updated description",
        "priority": "high",
        "createdAt": "2024-04-10T10:30:00.000Z",
        "updatedAt": "2024-04-10T15:45:00.000Z"
    },
    "message": "Task updated successfully"
}
```

#### DELETE /api/tasks/:id

Delete a single task

**Response:**

```json
{
    "success": true,
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Deleted task",
        "completed": false,
        "description": "Task description",
        "priority": "medium",
        "createdAt": "2024-04-10T10:30:00.000Z",
        "updatedAt": "2024-04-10T10:30:00.000Z"
    },
    "message": "Task deleted successfully"
}
```

#### DELETE /api/tasks

Delete all tasks

**Response:**

```json
{
    "success": true,
    "data": {
        "deletedCount": 5
    },
    "message": "5 tasks deleted successfully"
}
```

### Enhanced Endpoints (Bonus Features)

#### GET /api/tasks/status/:status

Get tasks by completion status (active/completed)

```
GET /api/tasks/status/completed
GET /api/tasks/status/active
```

#### GET /api/tasks/priority/:priority

Get tasks by priority level (low/medium/high)

```
GET /api/tasks/priority/high
GET /api/tasks/priority/medium
GET /api/tasks/priority/low
```

#### GET /api/tasks/search/:query

Search tasks by title (case-insensitive)

```
GET /api/tasks/search/mern
```

### Server Endpoints

#### GET /health

Health check endpoint

**Response:**

```json
{
    "success": true,
    "message": "Server is running",
    "timestamp": "2024-04-10T10:30:00.000Z"
}
```

#### GET /

API information endpoint

**Response:**

```json
{
    "success": true,
    "message": "Task Manager API - MERN Stack",
    "version": "2.0.0",
    "endpoints": {
        "tasks": "/api/tasks",
        "health": "/health"
    }
}
```

## 🎨 UI Components

### TaskForm

- Clean input field for task titles
- Validation on client and server side
- Visual feedback during submission
- Responsive on all devices

### TaskItem

- Checkbox for marking tasks as complete
- Inline edit functionality
- Delete button
- Date display in friendly format
- Visual feedback for completed tasks

### FilterButtons

- Filter between All, Active, and Completed tasks
- Active state indication
- Responsive button layout

### Statistics Panel

- Shows total, active, and completed task counts
- Color-coded for easy visualization
- Responsive grid layout

## 📱 Responsive Design

The application is optimized for all screen sizes:

- **Desktop (1024px+)**: Full layout with side-by-side components
- **Tablet (768px-1023px)**: Adjusted spacing and font sizes
- **Mobile (480px-767px)**: Stacked layout, touch-friendly buttons
- **Small Mobile (<480px)**: Optimized for small screens with larger touch
  targets

All CSS media queries ensure seamless experience across devices.

## 💾 Data Persistence (MongoDB)

Tasks are stored in **MongoDB** database with the following Mongoose schema:

```javascript
{
  _id: ObjectId,                    // MongoDB auto-generated ID
  title: String,                    // Required, max 500 characters
  completed: Boolean,               // Default: false
  description: String,              // Optional
  priority: String,                 // 'low' | 'medium' | 'high'
  createdAt: Date,                  // Auto-generated timestamp
  updatedAt: Date                   // Auto-updated timestamp
}
```

### Schema Validation

- **title**: Required, 1-500 characters
- **completed**: Boolean flag (default: false)
- **description**: Optional text field
- **priority**: Enum ['low', 'medium', 'high'] (default: 'medium')
- **timestamps**: Automatically managed by Mongoose

Data persists across server restarts and is accessible via MongoDB queries.
Mongoose provides built-in validation and type checking.

See [MERN_SETUP.md](./MERN_SETUP.md) for MongoDB setup instructions.

## ✅ Validation

### Frontend Validation

- Empty task title check
- User-friendly error messages
- Input disabled during submission

### Backend Validation (Mongoose & Express)

- **Mongoose Schema Validation**:
  - Title field is required
  - Title must be a string with 1-500 characters
  - Title cannot be empty or whitespace only
  - Priority must be 'low', 'medium', or 'high'

- **Express Middleware Validation**:
  - Request body type checking
  - Additional business logic validation
  - MongoDB connection validation

- **Error Responses**:
  - 400: Invalid input or validation failed
  - 404: Task not found in database
  - 500: Server or database error

## 🔍 Error Handling

- API errors are caught and displayed to users
- Loading states provide user feedback
- 404 responses for non-existent tasks
- 400 responses for invalid input
- 500 responses for server errors
- Clear error messages in UI

## 📌 Code Quality

### Frontend

- **Component Structure**: Small, focused, reusable components
- **State Management**: React hooks (useState, useEffect)
- **Naming Conventions**: Clear, descriptive names for variables and functions
- **Code Organization**: Separation of concerns with dedicated component files
- **CSS Architecture**: Component-scoped styles with responsive design

### Backend (MERN)

- **Controller Pattern**: All route handlers organized in single
  `taskController.js` file
- **Separation of Concerns**:
  - Routes (`routes/taskRoutes.js`)
  - Controllers (`controllers/taskController.js`)
  - Models (`models/Task.js`)
  - Configuration (`config/db.js`)
- **Mongoose Best Practices**: Schema validation, timestamps, error handling
- **API Design**: RESTful endpoints with consistent response structure
- **Error Handling**: Comprehensive try-catch blocks and validation

## 🎯 Key Decisions & Trade-offs (MERN Stack)

### Decisions Made

1. **MongoDB + Mongoose**: Chosen for production-ready database layer
   - ✅ Persistent, scalable NoSQL database
   - ✅ Schema validation with Mongoose
   - ✅ Suitable for concurrent operations
   - ✅ Industry-standard for MERN stack

2. **Single Controller File**: All routes organized in `taskController.js`
   - ✅ Clear, centralized location for all handlers
   - ✅ Easy to understand API logic
   - ✅ Scalable for medium-sized projects
   - ⚠️ May need sub-controllers for very large projects

3. **Separate Config/Models/Routes**: Clear separation of concerns
   - ✅ Organized project structure
   - ✅ Easy to maintain and test
   - ✅ Professional architecture
   - ✅ Follows MERN best practices

4. **React Hooks over Redux**: Simpler state management for this scale
   - ✅ No boilerplate code
   - ✅ Easier to understand
   - ⚠️ Prop drilling for deeply nested components

5. **Inline Editing**: Edit tasks without modal
   - ✅ Better UX for small forms
   - ✅ Reduced complexity
   - ⚠️ Limited space for long titles on mobile

### Trade-offs

| Feature            | Chosen             | Alternative        | Reason                                    |
| ------------------ | ------------------ | ------------------ | ----------------------------------------- |
| Database           | MongoDB + Mongoose | File JSON/SQLite   | Scalability, production-ready, MERN stack |
| Controller Pattern | Single File        | Multiple Files     | Clarity for medium-sized API              |
| State Management   | React Hooks        | Redux              | Appropriate for app complexity            |
| ORM/ODM            | Mongoose           | Raw MongoDB/Prisma | Easier validation, best MERN practice     |
| Styling            | CSS3               | CSS-in-JS/Tailwind | Familiar, no dependencies                 |
| Testing            | Manual + Checklist | Jest/RTL           | Focus on core functionality               |

## 🧪 Testing the Application

### Manual Testing Checklist

- [ ] Create a new task successfully
- [ ] View all created tasks in the list
- [ ] Mark task as completed - checkbox should update visually
- [ ] Unmark completed task - should revert to active
- [ ] Delete a task - should remove from list
- [ ] Edit task title - save changes inline
- [ ] Filter tasks - verify each filter shows correct tasks
- [ ] Check statistics - count should match filtered view
- [ ] Test on mobile - verify responsive layout
- [ ] Test error handling - turn off backend, verify error message
- [ ] Test page refresh - verify tasks persist

### Testing API Manually

Using curl or Postman:

```bash
# Get all tasks
curl http://localhost:5000/tasks

# Create a task
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task"}'

# Update a task (replace ID)
curl -X PATCH http://localhost:5000/tasks/[ID] \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a task (replace ID)
curl -X DELETE http://localhost:5000/tasks/[ID]
```

## 🚀 Deployment

### Backend Deployment

The backend can be deployed to:

- Heroku
- AWS Lambda
- DigitalOcean
- Railway
- Render

Update the `REACT_APP_API_URL` in frontend `.env` to match deployed backend URL.

### Frontend Deployment

The frontend can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 📝 Notes for Reviewers

### Code Philosophy

- **Readability First**: Code is written to be understood by other developers
- **Comments**: Strategic comments explain "why" rather than "what"
- **Consistent Style**: Follows modern JavaScript/React conventions
- **Error Handling**: Comprehensive error handling for better UX

### Performance Considerations

- Component re-renders optimized with proper dependency arrays
- CSS written efficiently without unnecessary selectors
- API calls batch when possible (GET all tasks)

### Accessibility

- Semantic HTML elements
- Proper form labels and aria-labels
- Keyboard navigation support
- Color-coded feedback (not color-only)

## 🤝 Contributing

This is a portfolio project. For improvements or issues, please create a pull
request or issue.

## 📄 License

MIT License - feel free to use this project for learning and portfolio purposes.

---

**Created by:** Internship Candidate\
**Date:** April 2024\
**Status:** Complete ✅
