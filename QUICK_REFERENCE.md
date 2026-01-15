# Quick Reference Guide

## Project Overview

A **full-stack TODO application** combining React (frontend) and Spring Boot (backend) with in-memory storage.

## Quick Start (5 Minutes)

### 1. Start Backend

```bash
cd backend
mvn spring-boot:run
# Runs on http://localhost:8080
```

### 2. Start Frontend

```bash
cd frontend
npm install  # First time only
npm run dev
# Runs on http://localhost:3000
```

### 3. Open Browser

```
http://localhost:3000
```

## Project Structure

```
TODO-JAVA/
├── frontend/                # React app
│   ├── src/components/      # React components
│   ├── src/services/        # API service
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/                 # Spring Boot app
│   ├── src/main/java/
│   │   └── com/example/todo/
│   │       ├── controller/  # REST endpoints
│   │       ├── service/     # Business logic
│   │       ├── repository/  # Data storage
│   │       └── model/       # Data models
│   ├── pom.xml
│   └── src/main/resources/
│
├── README.md                # Project overview
├── SETUP_GUIDE.md          # Installation guide
├── FRONTEND_GUIDE.md       # Frontend architecture
└── BACKEND_GUIDE.md        # Backend architecture
```

## React Components

### Component Tree

```
App
├── TodoForm        (Add todos)
├── TodoList        (Display todos)
│   └── TodoItem    (Individual items)
└── Footer          (Statistics)
```

### React Hooks Used

- `useState`: Manage todos, loading, error, editing state
- `useEffect`: Fetch todos on mount

### Component Props Flow

```
App (state management)
  ↓
TodoForm (props: onAddTodo)
TodoList (props: todos, callbacks)
  ↓
TodoItem (props: todo, callbacks)
```

## React Hooks Examples

```javascript
// State Management
const [todos, setTodos] = useState([]);
const [loading, setLoading] = useState(false);

// Side Effects
useEffect(() => {
  fetchTodos();
}, []); // Empty dependency = runs once on mount

// Conditional Rendering
if (loading) return <div>Loading...</div>;
if (todos.length === 0) return <div>No todos</div>;
```

## Spring Boot Layers

### 1. Model

```java
@Data
public class Todo {
    private Long id;
    private String title;
    private boolean completed;
}
```

### 2. Repository (Data Access)

```java
@Repository
public class TodoRepository {
    private Map<Long, Todo> todos = new HashMap<>();

    public Todo save(Todo todo) { ... }
    public Optional<Todo> findById(Long id) { ... }
    public List<Todo> findAll() { ... }
    public void deleteById(Long id) { ... }
}
```

### 3. Service (Business Logic)

```java
@Service
public class TodoService {
    @Autowired
    private TodoRepository todoRepository;

    public Todo createTodo(Todo todo) { ... }
    public Todo updateTodo(Long id, Todo todo) { ... }
    public List<Todo> getAllTodos() { ... }
}
```

### 4. Controller (REST API)

```java
@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:3000")
public class TodoController {
    @Autowired
    private TodoService todoService;

    @GetMapping
    public ResponseEntity<List<Todo>> getAllTodos() { ... }

    @PostMapping
    public ResponseEntity<Todo> createTodo(@RequestBody Todo todo) { ... }

    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(
        @PathVariable Long id,
        @RequestBody Todo todo) { ... }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) { ... }
}
```

## API Endpoints

### Base URL: `http://localhost:8080/api/todos`

| Method | Endpoint | Purpose           |
| ------ | -------- | ----------------- |
| GET    | `/`      | Get all todos     |
| GET    | `/{id}`  | Get specific todo |
| POST   | `/`      | Create new todo   |
| PUT    | `/{id}`  | Update todo       |
| DELETE | `/{id}`  | Delete todo       |
| DELETE | `/`      | Delete all todos  |

### Example Requests

**Create:**

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","completed":false}'
```

**Get All:**

```bash
curl http://localhost:8080/api/todos
```

**Update:**

```bash
curl -X PUT http://localhost:8080/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk and bread","completed":true}'
```

**Delete:**

```bash
curl -X DELETE http://localhost:8080/api/todos/1
```

## Data Flow: Add Todo

```
1. User types in TodoForm input
   ↓
2. User clicks "Add Todo" button
   ↓
3. onAddTodo(title) called in App
   ↓
4. todoService.createTodo() sends POST to backend
   ↓
5. Backend TodoController receives request
   ↓
6. TodoService.createTodo() called
   ↓
7. TodoRepository.save() stores in HashMap with auto-generated ID
   ↓
8. Response sent back with new todo (including ID)
   ↓
9. App state updated: setTodos([...todos, newTodo])
   ↓
10. React re-renders TodoList
    ↓
11. New todo appears in list with ID
```

## HTTP Status Codes

| Code | Meaning      | Usage                       |
| ---- | ------------ | --------------------------- |
| 200  | OK           | Successful GET, PUT, DELETE |
| 201  | Created      | Successful POST             |
| 204  | No Content   | Successful DELETE           |
| 404  | Not Found    | Resource doesn't exist      |
| 500  | Server Error | Unexpected error            |

## CORS Configuration

**Backend** (TodoController.java):

```java
@CrossOrigin(
    origins = "http://localhost:3000",
    allowedHeaders = "*",
    methods = {GET, POST, PUT, DELETE, OPTIONS}
)
```

This allows React frontend to call backend API.

## Axios Service Configuration

**Frontend** (todoService.js):

```javascript
const API_URL = "http://localhost:8080/api/todos";

const todoService = {
  getAllTodos: () => axios.get(API_URL),
  getTodoById: (id) => axios.get(`${API_URL}/${id}`),
  createTodo: (todo) => axios.post(API_URL, todo),
  updateTodo: (id, todo) => axios.put(`${API_URL}/${id}`, todo),
  deleteTodo: (id) => axios.delete(`${API_URL}/${id}`),
};
```

## Common Commands

### Backend

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run

# Run Tests
mvn test

# Clean
mvn clean
```

### Frontend

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Debugging

### Frontend (Browser DevTools)

1. Press `F12` to open DevTools
2. Console tab: Check for JavaScript errors
3. Network tab: Check API calls and responses
4. React DevTools extension: Inspect component state

### Backend (Console)

1. Check terminal output for errors
2. Enable DEBUG logging in `application.properties`
3. Add System.out.println() for debugging
4. Use IDE debugger for stepping through code

### Common Issues

| Problem             | Solution                          |
| ------------------- | --------------------------------- |
| Port already in use | Kill process or change port       |
| CORS error          | Check backend @CrossOrigin        |
| API not responding  | Verify backend is running on 8080 |
| Blank screen        | Check browser console for errors  |
| 404 error           | Verify correct API URL            |

## File Modifications

### To add new feature:

1. **Add API endpoint**: Modify `TodoController.java`
2. **Add service logic**: Update `TodoService.java`
3. **Update storage**: Modify `TodoRepository.java`
4. **Add frontend call**: Update `todoService.js`
5. **Add React component**: Create/update component files
6. **Add styling**: Update `App.css`

## Key Technologies

### Frontend Stack

- **React 18**: UI library
- **Vite**: Build tool (faster than Create React App)
- **Axios**: HTTP client (simpler than fetch)
- **CSS3**: Styling

### Backend Stack

- **Spring Boot 3**: Java framework
- **Spring Web**: REST API support
- **Lombok**: Reduce boilerplate (@Data, @Autowired, etc.)
- **Maven**: Build tool
- **Java 17**: Programming language

## Useful Links

- React Hooks: https://react.dev/reference/react/hooks
- Spring Boot: https://spring.io/projects/spring-boot
- Axios Docs: https://axios-http.com/
- Maven Docs: https://maven.apache.org/
- Vite Docs: https://vitejs.dev/

## Tips & Tricks

### React

```javascript
// Debug state changes
console.log("todos:", todos);
console.log("loading:", loading);
console.log("error:", error);

// Use React DevTools browser extension for inspection
// Watch for unnecessary re-renders
```

### Spring Boot

```java
// Add debug logging
System.out.println("Creating todo: " + todo.getTitle());

// Check data in repository
List<Todo> all = todoRepository.findAll();
System.out.println("Total todos: " + all.size());
```

### Postman/cURL

```bash
# Save response to file
curl http://localhost:8080/api/todos > todos.json

# Pretty print JSON
curl http://localhost:8080/api/todos | jq

# Check headers
curl -v http://localhost:8080/api/todos
```

## Performance

### Current Performance

- In-memory storage: O(1) access
- API response time: < 10ms
- Frontend renders: Efficient with React hooks

### Optimization Ideas

- Add pagination for large datasets
- Add caching on frontend
- Use React.memo() for components
- Database indexing (when using DB)

## Security Notes

⚠️ **For Development Only**

**Current Security Issues:**

- ❌ No authentication
- ❌ CORS allows all headers
- ❌ No input validation
- ❌ Data lost on restart
- ❌ No HTTPS

**For Production:**

- ✅ Add Spring Security
- ✅ Add JWT authentication
- ✅ Implement HTTPS/SSL
- ✅ Use database
- ✅ Add input validation
- ✅ Restrict CORS
- ✅ Add rate limiting

## Next Steps

1. ✅ Run application locally
2. ✅ Test all CRUD operations
3. ✅ Read detailed guides (FRONTEND_GUIDE.md, BACKEND_GUIDE.md)
4. ✅ Explore the code
5. ✅ Make modifications
6. ✅ Add new features
7. ✅ Deploy to production

---

**Happy Coding! 🚀**
