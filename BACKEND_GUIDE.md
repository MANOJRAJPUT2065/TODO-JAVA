# Backend Architecture & API Guide

## Overview

The Spring Boot backend follows a **layered architecture** with clear separation of concerns:

- **Model**: Data structure (Todo entity)
- **Repository**: Data access layer (in-memory storage)
- **Service**: Business logic layer
- **Controller**: REST API endpoints

## Architecture Layers

```
┌──────────────────────────────┐
│    REST Client (React)       │
└──────────────┬───────────────┘
               │ HTTP/JSON
┌──────────────▼───────────────┐
│  Controller Layer            │
│  (TodoController.java)       │
│  - Request handling          │
│  - Response formatting       │
│  - CORS configuration        │
└──────────────┬───────────────┘
               │ Method calls
┌──────────────▼───────────────┐
│  Service Layer               │
│  (TodoService.java)          │
│  - Business logic            │
│  - Validation                │
│  - Transaction management    │
└──────────────┬───────────────┘
               │ Method calls
┌──────────────▼───────────────┐
│  Repository Layer            │
│  (TodoRepository.java)       │
│  - CRUD operations           │
│  - Data access               │
│  - In-memory storage         │
└──────────────┬───────────────┘
               │
┌──────────────▼───────────────┐
│  Data Storage                │
│  (HashMap in memory)         │
└──────────────────────────────┘
```

## Component Details

### Model Layer

**File**: `Todo.java`

```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Todo {
    private Long id;           // Unique identifier
    private String title;      // Todo description
    private boolean completed; // Completion status
}
```

**Annotations**:

- `@Data`: Generates getters, setters, toString, equals, hashCode (Lombok)
- `@NoArgsConstructor`: Default constructor
- `@AllArgsConstructor`: Constructor with all fields

**JSON Representation**:

```json
{
  "id": 1,
  "title": "Learn Spring Boot",
  "completed": false
}
```

### Repository Layer

**File**: `TodoRepository.java`

**Purpose**: In-memory data storage using HashMap

**Key Components**:

```java
private final Map<Long, Todo> todos = new HashMap<>();
private Long idCounter = 1L;  // Auto-increment ID
```

**Methods**:

1. **findAll()**: Get all todos

   ```java
   public List<Todo> findAll()
   return new ArrayList<>(todos.values());
   ```

2. **findById(Long id)**: Get single todo

   ```java
   public Optional<Todo> findById(Long id)
   return Optional.ofNullable(todos.get(id));
   ```

3. **save(Todo todo)**: Create or update

   ```java
   public Todo save(Todo todo) {
       if (todo.getId() == null) {
           todo.setId(idCounter++);  // Auto-increment
       }
       todos.put(todo.getId(), todo);
       return todo;
   }
   ```

4. **deleteById(Long id)**: Delete todo

   ```java
   public void deleteById(Long id)
   todos.remove(id);
   ```

5. **existsById(Long id)**: Check existence
6. **deleteAll()**: Clear all todos

### Service Layer

**File**: `TodoService.java`

**Purpose**: Business logic and validation

**Annotations**:

```java
@Service
public class TodoService {
    @Autowired
    private TodoRepository todoRepository;
}
```

**Methods**:

1. **getAllTodos()**

   - Gets all todos from repository
   - Used by: GET /api/todos

2. **getTodoById(Long id)**

   - Returns Optional<Todo>
   - Handles non-existent todos gracefully
   - Used by: GET /api/todos/{id}

3. **createTodo(Todo todo)**

   - Clears ID to ensure new todo
   - Validates title is not null
   - Used by: POST /api/todos

4. **updateTodo(Long id, Todo todoDetails)**

   - Fetches existing todo
   - Updates fields if provided
   - Maintains ID consistency
   - Used by: PUT /api/todos/{id}

5. **deleteTodo(Long id)**

   - Removes todo from storage
   - Used by: DELETE /api/todos/{id}

6. **deleteAllTodos()**
   - Clears all todos
   - Used by: DELETE /api/todos

### Controller Layer

**File**: `TodoController.java`

**Endpoint Base**: `/api/todos`

**CORS Configuration**:

```java
@CrossOrigin(
    origins = "http://localhost:3000",
    allowedHeaders = "*",
    methods = {GET, POST, PUT, DELETE, OPTIONS}
)
```

**Endpoints**:

#### 1. GET /api/todos

```java
@GetMapping
public ResponseEntity<List<Todo>> getAllTodos()
```

- **Returns**: 200 OK with list of todos
- **Example Response**:
  ```json
  [
    { "id": 1, "title": "Learn React", "completed": false },
    { "id": 2, "title": "Learn Spring Boot", "completed": true }
  ]
  ```

#### 2. GET /api/todos/{id}

```java
@GetMapping("/{id}")
public ResponseEntity<Todo> getTodoById(@PathVariable Long id)
```

- **Parameter**: `id` (path variable)
- **Returns**:
  - 200 OK with todo if found
  - 404 Not Found if not found
- **Example Response**:
  ```json
  { "id": 1, "title": "Learn React", "completed": false }
  ```

#### 3. POST /api/todos

```java
@PostMapping
public ResponseEntity<Todo> createTodo(@RequestBody Todo todo)
```

- **Request Body**:
  ```json
  { "title": "New Todo", "completed": false }
  ```
- **Returns**: 201 Created with created todo
- **Example Response**:
  ```json
  { "id": 1, "title": "New Todo", "completed": false }
  ```

#### 4. PUT /api/todos/{id}

```java
@PutMapping("/{id}")
public ResponseEntity<Todo> updateTodo(
    @PathVariable Long id,
    @RequestBody Todo todoDetails)
```

- **Parameter**: `id` (path variable)
- **Request Body** (partial update):
  ```json
  { "title": "Updated Title", "completed": true }
  ```
- **Returns**:
  - 200 OK with updated todo if found
  - 404 Not Found if not found

#### 5. DELETE /api/todos/{id}

```java
@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteTodo(@PathVariable Long id)
```

- **Parameter**: `id` (path variable)
- **Returns**:
  - 204 No Content if deleted
  - 404 Not Found if not found

#### 6. DELETE /api/todos

```java
@DeleteMapping
public ResponseEntity<Void> deleteAllTodos()
```

- **Returns**: 204 No Content
- **Warning**: Deletes all todos

## HTTP Status Codes

| Code | Meaning      | Usage                                   |
| ---- | ------------ | --------------------------------------- |
| 200  | OK           | Successful GET, PUT, DELETE             |
| 201  | Created      | Successful POST                         |
| 204  | No Content   | Successful DELETE with no response body |
| 400  | Bad Request  | Invalid request data                    |
| 404  | Not Found    | Resource doesn't exist                  |
| 500  | Server Error | Unexpected error                        |

## Request/Response Examples

### Create Todo

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "completed": false}'
```

**Response (201)**:

```json
{ "id": 1, "title": "Buy groceries", "completed": false }
```

### Get All Todos

```bash
curl http://localhost:8080/api/todos
```

**Response (200)**:

```json
[
  { "id": 1, "title": "Buy groceries", "completed": false },
  { "id": 2, "title": "Learn Java", "completed": true }
]
```

### Update Todo

```bash
curl -X PUT http://localhost:8080/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries and cook", "completed": true}'
```

**Response (200)**:

```json
{ "id": 1, "title": "Buy groceries and cook", "completed": true }
```

### Delete Todo

```bash
curl -X DELETE http://localhost:8080/api/todos/1
```

**Response (204)**: No content

## Data Flow Example: Create Todo

```
1. Client sends POST /api/todos
   {"title": "New Task", "completed": false}
       ↓
2. TodoController.createTodo() receives request
   Validates JSON → Maps to Todo object
       ↓
3. Calls todoService.createTodo(todo)
   - Sets ID to null
   - Calls repository.save()
       ↓
4. TodoRepository.save() executed
   - Generates new ID (idCounter++)
   - Stores in HashMap
   - Returns Todo with ID
       ↓
5. Response with status 201 Created
   {"id": 1, "title": "New Task", "completed": false}
       ↓
6. Client (React) receives response
   Updates state with new todo
   UI renders new todo in list
```

## In-Memory Storage Details

**Storage Type**: HashMap with Long key and Todo value

**Characteristics**:

- ✅ Fast access O(1)
- ✅ No database setup needed
- ❌ Data lost on restart
- ❌ Not suitable for production
- ✅ Perfect for learning/development

**ID Generation**:

- Auto-incremented counter
- Starts at 1
- Incremented on each new todo
- Never reused (even after deletion)

**Scalability**:

- In-memory storage limited by heap size
- Good for < 10,000 todos
- For larger datasets, use database

## Dependency Injection

**Spring Annotations**:

```java
@Service          // Marks class as service
@Repository       // Marks class as repository
@Autowired        // Injects dependency
@RestController   // REST controller (combines @Controller + @ResponseBody)
@CrossOrigin      // Enables CORS
```

**Dependency Flow**:

```
Spring Container
    ↓
Creates TodoRepository bean
    ↓
Creates TodoService bean (injects TodoRepository)
    ↓
Creates TodoController bean (injects TodoService)
    ↓
Controller ready to handle HTTP requests
```

## Configuration

**File**: `application.properties`

```properties
spring.application.name=todo-app
server.port=8080
server.servlet.context-path=/
logging.level.root=INFO
logging.level.com.example.todo=DEBUG
```

**Key Settings**:

- `server.port=8080`: Runs on port 8080
- `context-path=/`: API at root path
- Logging levels for debugging

## Error Handling

**Current Approach**:

```java
if (optionalTodo.isPresent()) {
    // Process
} else {
    return ResponseEntity.notFound().build();
}
```

**Enhanced Error Handling**:
Could add:

- Global exception handler
- Custom error responses
- Validation annotations
- Business exception classes

## Testing Endpoints

### Using Postman

1. Create GET request to `http://localhost:8080/api/todos`
2. Create POST request with JSON body
3. Test all CRUD operations
4. Verify response status codes

### Using cURL

```bash
# List all
curl http://localhost:8080/api/todos

# Create
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'

# Update
curl -X PUT http://localhost:8080/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete
curl -X DELETE http://localhost:8080/api/todos/1
```

## Next Steps for Production

1. **Add Database**: Spring Data JPA + PostgreSQL/MySQL
2. **Add Validation**: @NotNull, @NotBlank, @Valid
3. **Add Logging**: Proper logging framework
4. **Add Security**: Spring Security for authentication
5. **Add Tests**: JUnit 5 + Mockito
6. **Add Documentation**: Swagger/OpenAPI
7. **Add Exception Handling**: Global exception handler
8. **Add Pagination**: For large datasets
