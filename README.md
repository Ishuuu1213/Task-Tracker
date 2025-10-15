# Task Tracker

A modern, responsive task management application built with React. This application allows you to efficiently manage your tasks with full CRUD operations, filtering, and a beautiful user interface.

## Features

### Core Functionality
- ✅ **Add Tasks**: Create new tasks with title, description, and priority level
- ✅ **Edit Tasks**: Update existing task information
- ✅ **Delete Tasks**: Remove tasks with confirmation dialog
- ✅ **Mark Complete**: Toggle task completion status
- ✅ **Filter Tasks**: View all, completed, or pending tasks
- ✅ **Persistent Storage**: Tasks are saved in browser localStorage

### User Interface
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface with Bootstrap 5 and custom styling
- 🏷️ **Priority System**: Visual priority indicators (High, Medium, Low)
- 📊 **Task Statistics**: Overview of total, completed, and pending tasks
- ⚡ **Smooth Animations**: Hover effects and transitions for better UX

### Technical Features
- 🔧 **Component Architecture**: Modular, reusable React components
- 💾 **Local Storage**: Data persistence without backend requirements
- 🎯 **Form Validation**: Client-side validation with error messages
- 📝 **JSDoc Comments**: Comprehensive code documentation
- 🎨 **CSS Best Practices**: Organized stylesheets with CSS variables

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── TaskForm.js     # Form for adding/editing tasks
│   ├── TaskList.js     # Container for task items
│   └── TaskItem.js     # Individual task display
├── services/           # Business logic and data management
│   └── TaskService.js  # localStorage operations and utilities
├── assets/             # Static assets
│   └── styles/         # CSS stylesheets
│       ├── index.css   # Global styles
│       └── App.css     # App-specific styles
├── App.js              # Main application component
└── index.js            # Application entry point
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd task-tracker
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
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## Usage

### Adding a Task
1. Enter a task title (required)
2. Optionally add a description
3. Select priority level (Low, Medium, High)
4. Click "Add Task"

### Managing Tasks
- **Complete**: Click the checkbox to mark a task as complete
- **Edit**: Click the edit button to modify task details
- **Delete**: Click the delete button and confirm removal

### Filtering Tasks
Use the filter buttons at the top:
- **All Tasks**: Shows all tasks
- **Pending**: Shows only incomplete tasks
- **Completed**: Shows only completed tasks

### Task Statistics
View your progress with the statistics cards showing:
- Total number of tasks
- Number of completed tasks
- Number of pending tasks

## Technical Implementation

### Components

#### TaskForm
- Handles task creation and editing
- Form validation with real-time feedback
- Supports all task properties (title, description, priority)

#### TaskList
- Displays filtered task items
- Shows task statistics
- Handles empty states

#### TaskItem
- Individual task representation
- Action buttons for edit/delete
- Visual completion status
- Priority indicators

#### TaskService
- Centralized data management
- localStorage integration
- CRUD operations
- Utility functions for filtering and searching

### Styling
- **Bootstrap 5**: Responsive grid system and components
- **Font Awesome**: Icons for better visual communication
- **Custom CSS**: Enhanced styling with CSS variables and animations
- **Responsive Design**: Mobile-first approach with breakpoints

### Data Storage
- Uses browser localStorage for data persistence
- No backend server required
- Data survives browser sessions
- Automatic data validation and error handling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Future Enhancements

Potential features for future versions:
- Task categories/tags
- Due dates and reminders
- Task search functionality
- Export/import capabilities
- Dark mode theme
- Task templates
- Collaboration features
- Cloud synchronization

