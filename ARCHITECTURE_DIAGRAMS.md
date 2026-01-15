# Architecture & Data Flow Diagrams

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                        │
│                   (http://localhost:3000)                   │
└────────────────────────┬────────────────────────────────────┘
                         │
                    HTTP/JSON
                  (Axios Client)
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND                           │
│              (Port 3000 - Vite Dev Server)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  App.jsx (State Management & API Calls)             │   │
│  │  ├─ useState: todos, loading, error                 │   │
│  │  ├─ useEffect: fetchTodos on mount                  │   │
│  │  └─ handlers: add, update, delete                   │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  TodoForm.jsx          TodoList.jsx   TodoItem.jsx  │   │
│  │  (Add Todos)          (Display)      (Edit/Delete)  │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  todoService.js (Axios Instance)                    │   │
│  │  └─ API URL: http://localhost:8080/api/todos        │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
                HTTP Request/Response
              GET, POST, PUT, DELETE
                JSON Payload
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                 SPRING BOOT BACKEND                         │
│              (Port 8080 - Embedded Tomcat)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  REST Controller Layer                              │   │
│  │  └─ TodoController: Request Mapping & CORS          │   │
│  │     ├─ GET    /api/todos                            │   │
│  │     ├─ GET    /api/todos/{id}                       │   │
│  │     ├─ POST   /api/todos                            │   │
│  │     ├─ PUT    /api/todos/{id}                       │   │
│  │     └─ DELETE /api/todos/{id}                       │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  Service Layer (Business Logic)                     │   │
│  │  └─ TodoService: Processing & Validation           │   │
│  │     ├─ createTodo()                                 │   │
│  │     ├─ updateTodo()                                 │   │
│  │     ├─ getAllTodos()                                │   │
│  │     └─ deleteTodo()                                 │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  Repository Layer (Data Access)                     │   │
│  │  └─ TodoRepository: CRUD Operations                 │   │
│  │     ├─ save()     (Create/Update)                   │   │
│  │     ├─ findAll()  (Read)                            │   │
│  │     ├─ findById() (Read one)                        │   │
│  │     └─ deleteById() (Delete)                        │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  Model                                              │   │
│  │  └─ Todo: id, title, completed                      │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
                    Direct Access
                    (In-Memory)
                         │
                         ▼
                  ┌─────────────┐
                  │  HashMap    │
                  │             │
                  │ ID → Todo   │
                  │  1 → {...}  │
                  │  2 → {...}  │
                  │  3 → {...}  │
                  └─────────────┘
```

## Request/Response Flow: Add Todo

```
┌──────────────────────────────────────────────────────────────────┐
│                         BROWSER (React)                          │
│                                                                  │
│  1. User Types: "Learn Java"                                    │
│  2. User Clicks: "Add Todo" button                              │
│  3. TodoForm.handleSubmit() triggered                           │
│  4. onAddTodo("Learn Java") called                              │
│  5. App.handleAddTodo("Learn Java") executed                    │
│                                                                  │
└──────────────────────┬───────────────────────────────────────────┘
                       │
                       │ todoService.createTodo()
                       │ axios.post('http://localhost:8080/api/todos', {
                       │   title: 'Learn Java',
                       │   completed: false
                       │ })
                       ▼
        ┌─────────────────────────────────┐
        │  HTTP POST REQUEST SENT         │
        │                                 │
        │  Header:                        │
        │    Content-Type: application/json
        │    Origin: http://localhost:3000│
        │                                 │
        │  Body:                          │
        │  {                              │
        │    "title": "Learn Java",       │
        │    "completed": false           │
        │  }                              │
        └─────────────────────────────────┘
                       │
                       │ Travel to Backend
                       │ (localhost:8080)
                       ▼
┌──────────────────────────────────────────────────────────────────┐
│                 SPRING BOOT SERVER (Backend)                     │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 1. TodoController.createTodo() receives POST request       │ │
│  │ 2. @RequestBody deserializes JSON to Todo object          │ │
│  │ 3. Calls todoService.createTodo(todo)                      │ │
│  │                                                            │ │
│  │ 4. TodoService.createTodo() executes:                      │ │
│  │    - Sets ID to null (ensures new todo)                   │ │
│  │    - Calls todoRepository.save(todo)                       │ │
│  │                                                            │ │
│  │ 5. TodoRepository.save() executes:                         │ │
│  │    - Checks if ID is null (it is)                         │ │
│  │    - Sets ID = idCounter++ (generates ID: 1)             │ │
│  │    - Stores in HashMap: todos.put(1, todo)              │ │
│  │    - Returns Todo with ID set                             │ │
│  │                                                            │ │
│  │ 6. Response built and returned:                           │ │
│  │    - Status Code: 201 (Created)                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└──────────────────────┬───────────────────────────────────────────┘
                       │
        ┌─────────────────────────────────┐
        │  HTTP 201 RESPONSE SENT         │
        │                                 │
        │  Header:                        │
        │    Content-Type: application/json
        │    Access-Control-Allow-Origin: │
        │    http://localhost:3000        │
        │                                 │
        │  Body:                          │
        │  {                              │
        │    "id": 1,                     │
        │    "title": "Learn Java",       │
        │    "completed": false           │
        │  }                              │
        └─────────────────────────────────┘
                       │
                       │ Response returned to Frontend
                       ▼
┌──────────────────────────────────────────────────────────────────┐
│                      BROWSER (React)                             │
│                                                                  │
│  7. Axios promise resolves with response data                   │
│  8. handleAddTodo receives: {id: 1, title: "Learn Java", ...}  │
│  9. setTodos([...todos, newTodo]) updates state               │
│  10. App component re-renders                                   │
│  11. TodoList receives updated todos array                      │
│  12. TodoItem appears in list with ID and text                 │
│  13. UI shows: "1. Learn Java ✓ 🗑️"                             │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App (State: todos, loading, error, editingId, editingText)
│
├─ Header
│  └─ "📝 TODO Application"
│
├─ Main
│  │
│  ├─ Error Message (if error exists)
│  │  └─ Displays: error text
│  │
│  ├─ TodoForm
│  │  ├─ Props: onAddTodo
│  │  ├─ Local State: input
│  │  └─ Renders: Input + Button
│  │     └─ onSubmit: calls onAddTodo(input)
│  │
│  ├─ Loading Indicator (if loading)
│  │  └─ Displays: "Loading todos..."
│  │
│  └─ TodoList
│     ├─ Props: todos, callbacks, editingId, editingText
│     ├─ Renders: List of TodoItems OR "No todos" message
│     │
│     └─ TodoItem (for each todo)
│        ├─ Props: todo, callbacks, editing state
│        ├─ State: isEditing
│        └─ Renders: Either
│           ├─ Normal View:
│           │  ├─ Checkbox (onToggle)
│           │  ├─ Title (strikethrough if completed)
│           │  ├─ Edit Button (✏️)
│           │  └─ Delete Button (🗑️)
│           │
│           └─ Edit View:
│              ├─ Text Input (editable)
│              ├─ Save Button (onSubmit)
│              └─ Cancel Button (onCancel)
│
└─ Footer
   └─ Stats: "Total: 3 todos | Completed: 1"
```

## State Management Flow

```
App Component State
│
├─ todos: Todo[]
│  │
│  └─ When updated:
│     ├─ TodoList receives new props
│     └─ TodoItem re-renders
│
├─ loading: boolean
│  │
│  └─ When true:
│     └─ Shows "Loading..." message
│
├─ error: string | null
│  │
│  └─ When set:
│     └─ Shows error message banner
│
├─ editingId: number | null
│  │
│  └─ When set:
│     └─ TodoItem switches to edit mode
│
└─ editingText: string
   │
   └─ When updated:
      └─ Edit input reflects changes
```

## API Endpoint Flow

```
Frontend Request
    │
    ├─ GET /api/todos          → Retrieve all todos
    │  Response: [Todo, Todo, ...]
    │
    ├─ GET /api/todos/{id}     → Retrieve one todo
    │  Response: Todo
    │
    ├─ POST /api/todos         → Create new todo
    │  Body: {title, completed}
    │  Response: Todo (with ID)
    │
    ├─ PUT /api/todos/{id}     → Update existing todo
    │  Body: {title?, completed?}
    │  Response: Todo (updated)
    │
    ├─ DELETE /api/todos/{id}  → Delete one todo
    │  Response: 204 (no content)
    │
    └─ DELETE /api/todos       → Delete all todos
       Response: 204 (no content)
```

## Data Transformation Journey

```
┌─────────────────────┐
│   React Component   │
│  (JavaScript Obj)   │
│ {                   │
│   id: 1,            │
│   title: "Learn"    │
│   completed: false  │
│ }                   │
└─────────────────────┘
         │
         │ JSON.stringify()
         │ (Axios does this)
         ▼
┌─────────────────────────────────┐
│      JSON String                │
│ {"id":1,"title":"Learn"...}     │
│                                 │
│ Sent in HTTP Request Body       │
└─────────────────────────────────┘
         │
         │ HTTP POST Request
         │ to Spring Backend
         ▼
┌─────────────────────────────────┐
│  Spring Boot Receives           │
│                                 │
│ @RequestBody Todo todo          │
│ (Jackson deserializes JSON)     │
│                                 │
│ Todo object created:            │
│ - id: 1                         │
│ - title: "Learn"                │
│ - completed: false              │
└─────────────────────────────────┘
         │
         │ Processed in Java
         │ (Business Logic)
         ▼
┌─────────────────────────────────┐
│  Response Built                 │
│                                 │
│  ResponseEntity<Todo>           │
│  Status: 201 (Created)          │
│  Body: Todo object              │
│                                 │
│  (Jackson serializes to JSON)   │
└─────────────────────────────────┘
         │
         │ JSON Response
         │ in HTTP Response Body
         ▼
┌─────────────────────────────────┐
│      JSON String                │
│ {"id":1,"title":"Learn"...}     │
│                                 │
│ Sent in HTTP Response           │
└─────────────────────────────────┘
         │
         │ Axios receives
         │ JSON.parse()
         ▼
┌─────────────────────────────────┐
│   React Component               │
│  (JavaScript Obj)               │
│ {                               │
│   id: 1,                        │
│   title: "Learn",               │
│   completed: false              │
│ }                               │
│                                 │
│ Added to state: setTodos()      │
│ Component re-renders            │
└─────────────────────────────────┘
```

## Error Handling Flow

```
Frontend Request
    │
    ├─ SUCCESS (Status 200-299)
    │  ├─ Data returned
    │  ├─ State updated
    │  └─ UI re-renders
    │
    ├─ CLIENT ERROR (Status 400-499)
    │  ├─ 400: Bad Request (invalid JSON)
    │  ├─ 404: Not Found (resource doesn't exist)
    │  └─ Caught in catch block
    │     ├─ setError('message')
    │     └─ Error displayed to user
    │
    ├─ SERVER ERROR (Status 500-599)
    │  ├─ 500: Internal Server Error
    │  └─ Caught in catch block
    │     ├─ setError('message')
    │     └─ Error displayed to user
    │
    └─ NETWORK ERROR
       ├─ Connection refused
       ├─ Timeout
       └─ Caught in catch block
          ├─ setError('Failed to connect')
          └─ Error displayed to user
```

## Database Independence (In-Memory Storage)

```
Current Implementation: HashMap
┌────────────────────────────────┐
│  TodoRepository                │
│  ┌──────────────────────────┐  │
│  │ Map<Long, Todo> todos    │  │
│  │ Long idCounter = 1L      │  │
│  ├──────────────────────────┤  │
│  │ Methods:                 │  │
│  │ - findAll()              │  │
│  │ - findById(Long)         │  │
│  │ - save(Todo)             │  │
│  │ - deleteById(Long)       │  │
│  │ - existsById(Long)       │  │
│  │ - deleteAll()            │  │
│  └──────────────────────────┘  │
│                                │
│  Advantages:                   │
│  ✓ Fast (O(1) access)         │
│  ✓ No database setup          │
│  ✓ Learning friendly          │
│                                │
│  Disadvantages:                │
│  ✗ Data lost on restart       │
│  ✗ Not scalable               │
│  ✗ Single-server only         │
└────────────────────────────────┘
         │
         │ Can be replaced with:
         ├─ JpaRepository + PostgreSQL
         ├─ MongoDB + MongoRepository
         ├─ H2 Database (in-memory DB)
         └─ Any database with Spring Data
```

## CORS Configuration

```
Frontend (http://localhost:3000)
          │
          │ Sends Request
          │ Header: Origin: http://localhost:3000
          ▼
Backend (@CrossOrigin annotation)
│
└─ Checks:
   ├─ Is origin in allowed list?
   │  └─ Origins: ["http://localhost:3000"] → YES
   │
   ├─ Is HTTP method allowed?
   │  └─ Methods: [GET, POST, PUT, DELETE, OPTIONS] → YES
   │
   ├─ Are headers allowed?
   │  └─ AllowedHeaders: "*" → YES
   │
   └─ Send CORS Headers in Response:
      ├─ Access-Control-Allow-Origin: http://localhost:3000
      ├─ Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
      ├─ Access-Control-Allow-Headers: *
      └─ Access-Control-Allow-Credentials: true (optional)

Browser receives response
          │
          └─ Checks CORS headers
             ├─ Origin matches? → YES
             ├─ Method allowed? → YES
             ├─ Headers allowed? → YES
             └─ REQUEST ALLOWED ✓
                Response data accessible to JavaScript
```

## Performance & Scaling

```
Current Setup:
┌──────────────────────────┐
│ In-Memory Storage        │
│ HashMap<Long, Todo>      │
│                          │
│ Characteristics:         │
│ - Read: O(1)             │
│ - Write: O(1)            │
│ - Delete: O(1)           │
│ - Memory: ~1KB per todo  │
│ - Max capacity: ~100K    │
│ - Server dependency: 1   │
│                          │
│ Good for:                │
│ ✓ < 10K todos           │
│ ✓ Single server         │
│ ✓ Learning/Development   │
│                          │
│ Not suitable for:        │
│ ✗ Production (data loss) │
│ ✗ > 100K todos          │
│ ✗ Multiple servers      │
└──────────────────────────┘

Future Scalability:
└─ Add Database (PostgreSQL/MySQL)
   └─ Use Spring Data JPA
      └─ EntityManager handles persistence
         └─ Scalable to millions of records
```

---

## Summary

This diagram shows how the React frontend communicates with the Spring Boot backend through HTTP/JSON requests and responses, with proper separation of concerns and clean architecture principles.

**Key Points:**

1. Frontend sends HTTP requests to backend API
2. Backend processes requests through layered architecture
3. Data stored in HashMap (in-memory)
4. Response sent back as JSON
5. Frontend updates state and re-renders UI
6. CORS allows cross-origin communication
7. Error handling at every layer
