# Frontend Architecture & Component Guide

## Overview

The React frontend is built with modern best practices using:

- **React Hooks** for state management
- **Functional Components** for clean, reusable code
- **Axios** for HTTP communication
- **CSS** for styling

## Component Hierarchy

```
App (Main Container)
├── TodoForm (Input)
├── TodoList (Container)
│   └── TodoItem (Individual Items)
└── Footer (Statistics)
```

## Components Breakdown

### App.jsx (Main Container)

**Purpose**: Central component managing application state and data fetching

**State Management**:

```javascript
const [todos, setTodos] = useState([]); // Array of all todos
const [loading, setLoading] = useState(false); // Loading indicator
const [error, setError] = useState(null); // Error messages
const [editingId, setEditingId] = useState(null); // Currently editing todo ID
const [editingText, setEditingText] = useState(""); // Text being edited
```

**Hooks Usage**:

- `useState`: Manage todos, loading, error, editing state
- `useEffect`: Fetch todos on component mount

**Key Functions**:

- `fetchTodos()`: Get all todos from API
- `handleAddTodo()`: Create new todo
- `handleUpdateTodo()`: Update existing todo
- `handleToggleTodo()`: Mark as completed/pending
- `handleDeleteTodo()`: Delete todo

**Data Flow**:

```
API Call → State Update → Re-render Children → UI Updated
```

### TodoForm.jsx (Input Component)

**Purpose**: Handle new todo creation

**State**:

```javascript
const [input, setInput] = useState(""); // Input field value
```

**Features**:

- Controlled input component
- Form submission handling
- Input validation (checks if not empty)
- Resets input after submission

**Props**:

- `onAddTodo(title)`: Callback when todo is added

### TodoList.jsx (Container Component)

**Purpose**: Display all todos in a list

**Props**:

- `todos`: Array of todos to display
- `onToggleTodo`: Callback for completion toggle
- `onDeleteTodo`: Callback for deletion
- `onEditTodo`: Callback to start editing
- `onUpdateTodo`: Callback to save edit
- `editingId`: ID of todo being edited
- `editingText`: Text of todo being edited
- `setEditingText`: Update editing text

**Features**:

- Maps todos array to TodoItem components
- Shows empty state if no todos
- Passes all necessary callbacks to children

### TodoItem.jsx (Individual Item Component)

**Purpose**: Render single todo with edit/delete actions

**Props**: (same as parent + individual todo)

**Features**:

- Two modes: Normal view and Edit mode
- Checkbox for completion toggle
- Edit button to enter edit mode
- Delete button to remove todo
- Save/Cancel buttons in edit mode
- Strikethrough styling for completed todos

**Edit Mode Flow**:

```
Normal View
  ↓
Click Edit Button → Set editingId and editingText
  ↓
Edit Form Appears
  ↓
Submit or Cancel → Reset editing state
  ↓
Back to Normal View
```

## Service Layer

### todoService.js

**Purpose**: Centralize API communication

**Configuration**:

```javascript
const API_URL = "http://localhost:8080/api/todos";
```

**Methods**:

1. **getAllTodos()**

   - GET `/api/todos`
   - Returns: Array of todos
   - Called on app mount

2. **getTodoById(id)**

   - GET `/api/todos/{id}`
   - Returns: Single todo object
   - Used for fetching specific todo

3. **createTodo(todo)**

   - POST `/api/todos`
   - Payload: `{title: string, completed: boolean}`
   - Returns: Created todo with ID

4. **updateTodo(id, todo)**

   - PUT `/api/todos/{id}`
   - Payload: `{title?: string, completed?: boolean}`
   - Returns: Updated todo

5. **deleteTodo(id)**
   - DELETE `/api/todos/{id}`
   - Returns: No content (204)

**Error Handling**:

- Try-catch blocks for all requests
- Console logging for debugging
- Error propagation to component

## Styling Strategy

**App.css** contains:

1. **Layout**:

   - Flexbox for alignment
   - Container with max-width 600px
   - Centered on screen

2. **Components**:

   - `.app-header`: Purple gradient background
   - `.todo-form`: Input and button layout
   - `.todo-list`: Vertical list of items
   - `.todo-item`: Individual item styling

3. **Interactive Elements**:

   - `.btn`: Base button styles
   - `.btn-add`: Primary action button
   - `.btn-edit`, `.btn-delete`: Inline actions
   - `.btn-save`, `.btn-cancel`: Edit mode buttons

4. **States**:
   - `.todo-item.completed`: Strikethrough + opacity
   - `.todo-item.editing`: Edit form display
   - `:hover` states for interactive feedback

## State Flow Diagram

```
┌─────────────┐
│  App State  │
└─────────────┘
       │
       ├─→ todos (managed by setTodos)
       ├─→ loading
       ├─→ error
       ├─→ editingId
       └─→ editingText
       │
       └─→ Passed as Props ↓
           ├─→ TodoForm
           ├─→ TodoList
           └─→ TodoItem
```

## Event Flow Example: Adding a Todo

```
1. User types in TodoForm input
   → setInput(value) updates local state

2. User clicks "Add Todo" button
   → handleSubmit() in TodoForm

3. TodoForm calls onAddTodo(title)
   → handleAddTodo() in App

4. App calls todoService.createTodo()
   → Axios POST to backend

5. Backend returns created todo with ID
   → setTodos([...todos, newTodo])

6. State update triggers re-render
   → TodoList updates with new todo

7. TodoItem appears in list with new data
```

## Event Flow Example: Editing a Todo

```
1. User clicks Edit (✏️) button
   → onEditTodo(id, text) called

2. App updates state:
   → setEditingId(id)
   → setEditingText(text)

3. TodoItem detects isEditing={true}
   → Shows edit form instead of normal view

4. User edits text in input
   → setEditingText(newValue) in TodoItem

5. User clicks Save
   → onUpdateTodo(id, newTitle) called

6. App calls todoService.updateTodo()
   → Axios PUT to backend

7. Backend returns updated todo
   → setTodos updates array

8. Reset editing state
   → setEditingId(null)
   → TodoItem returns to normal view
```

## Performance Considerations

1. **Re-renders**: Only parent App and affected child re-render
2. **Memoization**: Can use React.memo() for TodoItem if needed
3. **Debouncing**: Not needed for small datasets
4. **Lazy Loading**: Can implement if dealing with 1000+ todos

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- CSS Grid and Flexbox support needed
- Fetch API or Axios required

## Development Tips

1. **Debug State**:

   ```javascript
   console.log("todos:", todos);
   console.log("editingId:", editingId);
   ```

2. **Network Requests**:

   - Open DevTools → Network tab
   - Check requests to `/api/todos`
   - Verify request/response payloads

3. **Component Props**:

   - Use React DevTools extension
   - Inspect component props and state
   - Check re-render frequency

4. **Styling**:
   - Browser DevTools → Elements tab
   - Inspect CSS classes
   - Modify styles in real-time

## Common Issues & Solutions

| Issue                   | Solution                                   |
| ----------------------- | ------------------------------------------ |
| CORS Error              | Check backend CORS config and API URL      |
| Blank screen            | Check browser console for errors           |
| Data not updating       | Verify API response and state update       |
| Edit button not working | Check editingId and editingText state      |
| Delete not working      | Ensure backend delete endpoint returns 204 |
