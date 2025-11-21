# Task Manager App

A beautiful and functional Task Manager (To-Do) web application built with React JS. This project is designed for beginners to intermediate learners to practice and understand key React concepts.

## 🚀 Features

- ✅ **Add New Tasks** - Create tasks with descriptions
- ✅ **Mark Tasks Complete/Incomplete** - Toggle task status
- ✅ **Delete Tasks** - Remove tasks you no longer need
- ✅ **Filter Tasks** - View All, Completed, or Pending tasks
- ✅ **Search Tasks** - Real-time search through task descriptions
- ✅ **API Integration** - Load tasks from DummyJSON API (English tasks)
- ✅ **Dark Mode & Auto Theme** - Toggle between light and dark themes, or auto-detect system preference
- ✅ **Advanced Statistics** - Detailed task analytics with progress bar
- ✅ **Persistent Storage** - Tasks saved in LocalStorage
- ✅ **Real-time Statistics** - Track total, completed, pending, and deleted tasks
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Modern UI** - Beautiful gradient background and glass-morphism design
- ✅ **Navigation** - Multiple pages with React Router
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Loading States** - Visual feedback during API operations
- ✅ **Due Dates & Reminders** - Set due dates, highlight overdue/soon tasks
- ✅ **Categories/Tags** - Organize tasks with color-coded categories/tags and filter by them
- ✅ **Priority Levels** - Assign and filter by High, Medium, Low priority
- ✅ **Subtasks/Checklists** - Add, edit, and auto-complete subtasks within tasks
- ✅ **User Authentication** - Sign up, log in, and see user-specific tasks
- ✅ **Task Editing** - Inline editing for all task fields
- ✅ **Drag-and-Drop Reordering** - Reorder tasks and subtasks via drag-and-drop
- ✅ **Export/Import Tasks** - Download/upload tasks as JSON or CSV, with merging and duplicate avoidance
- ✅ **Bulk Actions** - Select multiple tasks for bulk complete/delete
- ✅ **Notifications** - Get reminders for due/overdue tasks
- ✅ **Progress Charts & Calendar** - Visualize progress and see tasks on a calendar

## 🛠 Tech Stack

- **React JS** (with Hooks)
- **React Router** (for navigation)
- **React Icons** (for beautiful icons)
- **Axios** (for API communication)
- **CSS3** (with modern styling)
- **LocalStorage API** (for data persistence)
- **DummyJSON API** (mock API for English tasks)
- **@hello-pangea/dnd** (for drag-and-drop)

## 📁 Project Structure

```
task-manager/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddTask.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TaskList.jsx
│   │   ├── SearchBar.jsx
│   │   ├── TaskStats.jsx
│   │   └── ThemeToggle.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── About.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── App.css
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

## 🎯 Learning Objectives

This project demonstrates the following React concepts:

### Core React Concepts
- **Functional Components** - Building reusable UI components
- **Props** - Passing data between components
- **State Management** - Using useState hook for local state
- **Side Effects** - Using useEffect hook for lifecycle events
- **Event Handling** - Managing user interactions

### Advanced Concepts
- **Conditional Rendering** - Showing/hiding elements based on state
- **Component Composition** - Building complex UIs from simple components
- **React Router** - Client-side routing and navigation
- **LocalStorage Integration** - Persisting data in the browser
- **API Integration** - Fetching data from external APIs
- **Error Handling** - Managing and displaying error states
- **Loading States** - Providing user feedback during async operations
- **Theme Management** - Implementing dark/light mode toggle

### Modern JavaScript
- **ES6+ Features** - Arrow functions, destructuring, spread operator
- **Array Methods** - map, filter, reduce for data manipulation
- **Date Handling** - Working with dates and formatting

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   # If you have git installed
   git clone <repository-url>
   cd task-manager
   
   # Or simply download and extract the project files
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📖 How to Use

### 1. Getting Started
- **Sign Up / Log In:**  
  On first visit, create a new account with a username and password, or log in if you already have one.
- **Theme Selection:**  
  Use the theme toggle (sun/moon icon) or the dropdown to switch between light, dark, and custom color themes.

---

### 2. Managing Tasks
- **Add a Task:**  
  Click “Add New Task” and fill in the task description.  
  (Optional) Set a due date, category (Work, Personal, Shopping, Study, Other), and priority (High, Medium, Low).  
  (Optional) Add subtasks by typing and pressing Enter or clicking the plus (+) button.  
  Click “Add Task” to save.
- **Edit a Task:**  
  Click the edit (✏️) icon on a task to modify its details, due date, category, priority, or subtasks.
- **Delete a Task:**  
  Click the trash (🗑️) icon to remove a task.
- **Mark as Complete/Incomplete:**  
  Click the circle/check icon to toggle a task or subtask's completion status.

---

### 3. Organizing Tasks
- **Categories & Priorities:**  
  Assign categories and priorities to help organize and filter your tasks.
- **Subtasks:**  
  Break down larger tasks into smaller steps using the subtasks feature.
- **Bulk Selection:**  
  Use the master checkbox to select all tasks for group actions.
- **Drag-and-Drop Reordering:**  
  Click and drag the handle (☰) to reorder tasks as you like.

---

### 4. Finding Tasks
- **Search:**  
  Use the search bar to quickly find tasks by keyword.
- **Filter:**  
  Filter tasks by status (All, Completed, Pending) using the available options.

---

### 5. Statistics & Progress
- **View Stats:**  
  See real-time statistics for total, completed, pending, and deleted tasks, plus your completion rate.

---

### 6. User & Theme Preferences
- **Theme Preferences:**  
  Your theme and color choices are saved automatically.
- **User Info:**  
  Your login and tasks are saved locally for your convenience.

---

### 7. Logging Out
- **Logout:**  
  Click the “Logout” button in the navigation bar to end your session.

---

**Tip:**  
All your data (tasks, preferences, user info) is stored locally in your browser, so you can pick up where you left off next time!

## 🎨 Design & User Experience

- **Glass-morphism Design** - Semi-transparent components with blur effects
- **Gradient Background** - Beautiful purple gradient
- **Smooth Animations** - Hover effects and transitions
- **Responsive Layout** - Adapts to different screen sizes
- **Intuitive Interface** - Easy to understand and use
- **Visual Feedback** - Clear indicators for task status, priority, and due dates
- **Accessibility** - Proper ARIA labels and keyboard navigation
- **Empty States** - Helpful messages when no tasks exist
- **Dark Mode & Auto Theme** - Comfortable viewing in any environment
- **Search & Filtering** - Quick task discovery and organization
- **Progress Tracking** - Visual completion rate indicator and charts
- **Error Handling** - Clear error messages with recovery options
- **Notifications** - Reminders for due/overdue tasks
- **Calendar View** - See all tasks by date

## 🌟 Advanced Features Explained

### Due Dates & Reminders
- Assign a due date to each task. Overdue and soon-due tasks are highlighted. The app can send browser notifications for reminders (if enabled).

### Categories/Tags
- Organize tasks with color-coded categories or tags. Filter tasks by category for better organization.

### Priority Levels
- Set each task as High, Medium, or Low priority. Priority is shown with colored labels and can be used for filtering and sorting.

### Subtasks/Checklists
- Break down tasks into smaller subtasks. Check off subtasks individually. Parent task auto-completes when all subtasks are done.

### User Authentication
- Sign up and log in to manage your own tasks. Each user sees only their own tasks. Session persists securely.

### Task Editing
- Edit any field of a task (description, due date, category, priority, subtasks) inline, without leaving the main view.

### Drag-and-Drop Reordering
- Reorder tasks and subtasks by dragging them. The new order is saved automatically.

### Export/Import Tasks
- Download your tasks as JSON or CSV. Import tasks from a file, with smart merging and duplicate avoidance.

### Bulk Actions
- Select multiple tasks to complete or delete them all at once, saving time on large lists.

### Auto Theme (Dark/Light)
- The app automatically matches your system's color scheme on first load. Manual theme selection overrides system preference and is saved for future visits.

### Notifications
- Get browser notifications for tasks that are due soon or overdue (requires permission).

### Progress Charts & Calendar
- Visualize your productivity with charts (e.g., completion rate, tasks by category/priority) and see all tasks on a calendar view.

## 🔧 Customization

### Adding New Features
You can extend this project by adding:

1. **Task Categories/Tags**
   - Add color-coded categories
   - Filter by category

2. **Due Dates**
   - Add date picker for tasks
   - Sort by due date

3. **Priority Levels**
   - High, Medium, Low priority
   - Visual indicators

4. **Search Functionality**
   - Search through tasks
   - Real-time filtering

5. **Dark Mode**
   - Toggle between light and dark themes
   - Persistent theme preference

### Styling Customization
- Modify colors in `src/styles/App.css`
- Change the gradient background
- Adjust component spacing and sizing
- Add custom animations

## 📚 Learning Resources

### React Documentation
- [React Official Docs](https://reactjs.org/docs/getting-started.html)
- [React Hooks](https://reactjs.org/docs/hooks-intro.html)
- [React Router](https://reactrouter.com/docs/en/v6)

### JavaScript Resources
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [ES6 Features](https://es6-features.org/)

## 🤝 Contributing

This is a learning project, but if you'd like to contribute:

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing framework
- React Router for navigation
- React Icons for beautiful icons
- The React community for inspiration and resources

---

**Happy Coding! 🎉**

Feel free to reach out if you have any questions or need help understanding any part of the code. 