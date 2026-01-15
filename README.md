# Full-Stack TODO Application

A complete full-stack TODO application built with **React** (frontend) and **Spring Boot** (backend).

## 📋 Project Structure

```
TODO-JAVA/
├── frontend/                          # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.jsx          # Component for adding new todos
│   │   │   ├── TodoList.jsx          # Container for displaying todos
│   │   │   └── TodoItem.jsx          # Individual todo item component
│   │   ├── services/
│   │   │   └── todoService.js        # HTTP service for API communication
│   │   ├── App.jsx                   # Main application component
│   │   ├── App.css                   # Styling
│   │   └── main.jsx                  # React entry point
│   ├── index.html                    # HTML template
│   ├── package.json                  # Dependencies
│   └── vite.config.js                # Vite configuration
│
└── backend/                          # Spring Boot application
    ├── src/main/java/com/example/todo/
    │   ├── controller/
    │   │   └── TodoController.java   # REST API endpoints
    │   ├── service/
    │   │   └── TodoService.java      # Business logic
    │   ├── repository/
    │   │   └── TodoRepository.java   # In-memory data storage
    │   ├── model/
    │   │   └── Todo.java             # Todo entity
    │   └── TodoApplication.java      # Spring Boot entry point
    ├── src/main/resources/
    │   └── application.properties    # Application configuration
    └── pom.xml                       # Maven dependencies
```

## 🚀 Key Features

### Frontend (React)

- **Component Architecture**: TodoForm, TodoList, TodoItem components
- **React Hooks**: useState for state management, useEffect for side effects
- **HTTP Client**: Axios for REST API communication
- **Styling**: Modern CSS with gradient backgrounds and smooth transitions
- **Features**:
  - ✅ Add new todos
  - ✏️ Edit existing todos
  - ✓ Mark todos as completed
  - 🗑️ Delete todos
  - 📊 Display todo statistics

### Backend (Spring Boot)

- **REST API**: Full CRUD operations
- **In-Memory Storage**: HashMap-based repository (no database required)
- **CORS Configuration**: Enabled for cross-origin requests from frontend
- **Clean Architecture**: Separation of concerns (Controller, Service, Repository)
- **Error Handling**: Proper HTTP status codes and responses

## 🔗 Data Flow

```
User Interaction (React UI)
        ↓
React Component (useState, useEffect)
        ↓
todoService.js (Axios HTTP Client)
        ↓
Spring Boot REST API (8080)
        ↓
TodoController → TodoService → TodoRepository
        ↓
In-Memory Storage (HashMap)
        ↓
Response sent back to React
        ↓
UI Updated
```

## 📡 API Endpoints

### Base URL: `http://localhost:8080/api/todos`

| Method | Endpoint          | Description      | Request Body                                |
| ------ | ----------------- | ---------------- | ------------------------------------------- |
| GET    | `/api/todos`      | Get all todos    | -                                           |
| GET    | `/api/todos/{id}` | Get todo by ID   | -                                           |
| POST   | `/api/todos`      | Create new todo  | `{"title": "...", "completed": false}`      |
| PUT    | `/api/todos/{id}` | Update todo      | `{"title": "...", "completed": true/false}` |
| DELETE | `/api/todos/{id}` | Delete todo      | -                                           |
| DELETE | `/api/todos`      | Delete all todos | -                                           |

### Example Requests

**Create Todo:**

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn React", "completed": false}'
```

**Update Todo:**

```bash
curl -X PUT http://localhost:8080/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn React and Spring Boot", "completed": true}'
```

**Get All Todos:**

```bash
curl http://localhost:8080/api/todos
```

**Delete Todo:**

```bash
curl -X DELETE http://localhost:8080/api/todos/1
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16+)
- Java JDK 17+
- Maven 3.6+
- Git (optional)

### Backend Setup (Spring Boot)

1. **Navigate to backend directory:**

```bash
cd backend
```

2. **Build the project:**

```bash
mvn clean install
```

3. **Run the application:**

```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup (React)

1. **Navigate to frontend directory:**

```bash
cd frontend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Run the development server:**

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🏗️ Architecture Details

### Backend Architecture

**Model Layer** (`Todo.java`)

- Represents the data structure
- Fields: id, title, completed

**Repository Layer** (`TodoRepository.java`)

- In-memory HashMap storage
- CRUD operations on todos
- Auto-incrementing ID generation

**Service Layer** (`TodoService.java`)

- Business logic implementation
- Validates requests
- Manages transactions (though not needed for in-memory storage)

**Controller Layer** (`TodoController.java`)

- REST API endpoints
- Request/response handling
- CORS configuration for frontend access
- HTTP status codes management

### Frontend Architecture

**Service Layer** (`todoService.js`)

- Centralized API communication
- Axios instances configured with API URL
- Error handling and logging

**Component Layer**

- `App.jsx`: Main container managing state and API calls
- `TodoForm.jsx`: Form for adding new todos
- `TodoList.jsx`: Container component displaying all todos
- `TodoItem.jsx`: Individual todo item with edit/delete actions

**State Management**

- `todos`: Array of all todos
- `loading`: Loading state for API calls
- `error`: Error messages
- `editingId`: ID of todo being edited
- `editingText`: Text being edited

## 🔒 CORS Configuration

The backend is configured to accept requests from the React frontend:

```java
@CrossOrigin(
    origins = "http://localhost:3000",
    allowedHeaders = "*",
    methods = {GET, POST, PUT, DELETE, OPTIONS}
)
```

This allows:

- Cross-origin requests from `http://localhost:3000`
- All HTTP methods (GET, POST, PUT, DELETE)
- All headers in requests

## 💾 Storage Details

The application uses **in-memory storage** via `HashMap`:

- Data persists only during the application runtime
- Restarting the server clears all data
- Perfect for development and learning
- Can be easily replaced with a database (e.g., Spring Data JPA + PostgreSQL)

## 📝 Example Usage

1. **Start the backend:**

```bash
cd backend
mvn spring-boot:run
```

2. **Start the frontend:**

```bash
cd frontend
npm run dev
```

3. **Open browser:**
   Navigate to `http://localhost:3000`

4. **Use the application:**

- Type a todo and click "Add Todo"
- Click ✓ to mark as completed
- Click ✏️ to edit a todo
- Click 🗑️ to delete a todo
- Stats displayed at the bottom

## 🎨 Styling

The application features:

- Modern gradient backgrounds (purple theme)
- Smooth animations and transitions
- Responsive design (works on mobile/tablet)
- Icon-based buttons for intuitive UX
- Color-coded actions (blue for edit, red for delete, green for save)

## 🧪 Testing the API

Use tools like:

- **Postman**: Visual API testing
- **cURL**: Command-line requests
- **Insomnia**: API client alternative
- **REST Client**: VS Code extension

## 📚 Technologies Used

### Frontend

- **React 18**: UI library
- **Vite**: Build tool
- **Axios**: HTTP client
- **CSS3**: Styling

### Backend

- **Spring Boot 3**: Framework
- **Spring Web**: REST API
- **Lombok**: Reduce boilerplate code
- **Maven**: Build tool
- **Java 17**: Programming language

## 🔄 Request/Response Flow

### Add Todo

```
React Component
  ↓
todoService.createTodo({title, completed})
  ↓
Axios POST to /api/todos
  ↓
TodoController.createTodo()
  ↓
TodoService.createTodo()
  ↓
TodoRepository.save()
  ↓
Returns Todo with generated ID
  ↓
Response sent to React
  ↓
setState(todos) updates UI
```

### Update Todo

```
React Component (Edit button clicked)
  ↓
setEditingId and setEditingText
  ↓
Edit form appears
  ↓
User submits updated text
  ↓
todoService.updateTodo(id, {title})
  ↓
Axios PUT to /api/todos/{id}
  ↓
TodoController.updateTodo()
  ↓
TodoService.updateTodo()
  ↓
Returns updated Todo
  ↓
setState(todos) updates UI
```

## 🐛 Troubleshooting

### CORS Error

- Ensure backend is running on port 8080
- Check frontend is accessing correct API URL in `todoService.js`
- Verify `@CrossOrigin` annotation is present

### Frontend can't connect to backend

- Check if backend is running: `http://localhost:8080/api/todos`
- Verify firewall allows port 8080
- Check browser console for errors

### Maven build issues

- Ensure Java 17+ is installed: `java -version`
- Clear Maven cache: `mvn clean`
- Update Maven: `mvn -v`

## 📖 Next Steps for Enhancement

1. **Add Database Support**: Replace HashMap with Spring Data JPA + PostgreSQL
2. **Add Authentication**: Spring Security for user login
3. **Add Categories**: Organize todos by category/project
4. **Add Due Dates**: Track deadlines for todos
5. **Add Filtering**: Filter by completed/pending status
6. **Add Search**: Search todos by keyword
7. **Add Persistence**: Save to file or database
8. **Add Unit Tests**: Jest for frontend, JUnit for backend

## 📄 License

This project is open source and available under the MIT License.

---

Happy coding! 🎉
