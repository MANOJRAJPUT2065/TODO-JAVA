# Setup & Installation Guide

## System Requirements

### Frontend

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)
- **Disk Space**: ~500MB for node_modules

### Backend

- **Java JDK**: 17 or higher
- **Maven**: 3.6.0 or higher
- **RAM**: 2GB minimum
- **Disk Space**: ~1GB for Maven dependencies

## Step-by-Step Installation

### 1. Backend Setup (Spring Boot)

#### Install Java 17

**Windows:**

```bash
# Check if Java is installed
java -version

# If not, download and install from oracle.com or adoptopenjdk.org
```

**Verify Installation:**

```bash
java -version
# Should show: openjdk version "17.x.x"

javac -version
# Should show: javac 17.x.x
```

#### Install Maven

**Windows:**

```bash
# Check if Maven is installed
mvn -version

# If not, download from maven.apache.org
# Add Maven bin directory to system PATH
```

**Verify Installation:**

```bash
mvn -version
# Should show: Apache Maven 3.x.x
```

#### Build Backend

```bash
# Navigate to backend directory
cd backend

# Clean and build
mvn clean install

# This will:
# - Download all dependencies
# - Compile Java code
# - Run tests (if any)
# - Create JAR file
```

**Expected Output:**

```
[INFO] BUILD SUCCESS
[INFO] Total time: XX s
[INFO] Finished at: YYYY-MM-DD
```

#### Run Backend

```bash
# Option 1: Using Maven
mvn spring-boot:run

# Option 2: Using Java jar (after build)
java -jar target/todo-app-1.0.0.jar
```

**Expected Output:**

```
2024-01-15 10:30:00 - Started TodoApplication in X seconds
Tomcat started on port(s): 8080
```

**Verify Backend is Running:**

```bash
# In another terminal
curl http://localhost:8080/api/todos

# Should return: []  (empty array)
```

### 2. Frontend Setup (React)

#### Install Node.js

**Windows:**

- Download from nodejs.org
- Run installer
- Follow prompts
- Restart terminal

**Verify Installation:**

```bash
node --version
# Should show: v16.x.x or higher

npm --version
# Should show: 7.x.x or higher
```

#### Install Dependencies

```bash
# Navigate to frontend directory
cd frontend

# Install all dependencies
npm install

# This will create node_modules directory with all packages
# Takes 2-5 minutes depending on internet speed
```

**Expected Output:**

```
added XXX packages in X.XXs
```

#### Run Frontend

```bash
# Start development server
npm run dev

# Development server will start (usually on port 3000)
```

**Expected Output:**

```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

**Verify Frontend is Running:**

```bash
# In browser, navigate to http://localhost:3000
# Should see: TODO Application page
```

## Complete Startup Sequence

### Terminal 1 - Backend

```bash
cd c:\Users\MANOJ\TODO-JAVA\backend
mvn spring-boot:run

# Waiting for: "Started TodoApplication in X seconds"
```

### Terminal 2 - Frontend

```bash
cd c:\Users\MANOJ\TODO-JAVA\frontend
npm run dev

# Waiting for: "Local: http://localhost:3000/"
```

### Browser - Access Application

```
Open: http://localhost:3000
```

## Verification Checklist

- [ ] Backend running on http://localhost:8080
- [ ] Frontend running on http://localhost:3000
- [ ] Can see TODO application in browser
- [ ] Can add a todo
- [ ] Can mark todo as complete
- [ ] Can edit a todo
- [ ] Can delete a todo
- [ ] No errors in browser console
- [ ] No errors in backend console

## Troubleshooting

### Port Already in Use

**Backend Port 8080 in Use:**

```bash
# Windows - Find process using port 8080
netstat -ano | findstr :8080

# Kill the process
taskkill /PID <PID> /F

# Or change port in backend application.properties
server.port=8081
```

**Frontend Port 3000 in Use:**

```bash
# Vite will automatically use next available port
# Or specify in vite.config.js
server: {
    port: 3001
}
```

### Maven Build Fails

**Solution 1: Clear Maven Cache**

```bash
cd backend
mvn clean
mvn install
```

**Solution 2: Check Java Version**

```bash
java -version
# Must be 17 or higher
```

**Solution 3: Update Maven**

```bash
mvn -version
# Download newer version if needed
```

### npm install Fails

**Solution 1: Clear npm Cache**

```bash
npm cache clean --force
cd frontend
npm install
```

**Solution 2: Delete node_modules**

```bash
cd frontend
rm -r node_modules  # or rmdir /s node_modules on Windows
npm install
```

**Solution 3: Check Node Version**

```bash
node --version
# Must be 16 or higher
```

### CORS Error in Browser

**Error Message**: "Access to XMLHttpRequest blocked by CORS policy"

**Solution 1: Verify Backend is Running**

```bash
curl http://localhost:8080/api/todos
# Should return: []
```

**Solution 2: Check Frontend API URL**
Open `frontend/src/services/todoService.js`

```javascript
const API_URL = "http://localhost:8080/api/todos";
```

**Solution 3: Verify CORS Configuration**
Check `backend/src/main/java/com/example/todo/controller/TodoController.java`

```java
@CrossOrigin(origins = "http://localhost:3000", ...)
```

### Application Shows Blank Screen

**Check Browser Console:**

1. Open DevTools (F12)
2. Go to Console tab
3. Look for errors
4. Common issues:
   - API URL is wrong
   - Backend is not running
   - Network error

**Check Backend:**

```bash
curl http://localhost:8080/api/todos
# Should return valid JSON
```

## Build for Production

### Frontend Build

```bash
cd frontend

# Create production build
npm run build

# Output goes to dist/ directory
# Can be deployed to web server
```

### Backend Build

```bash
cd backend

# Build JAR file
mvn clean package

# JAR file: target/todo-app-1.0.0.jar
# Can be deployed anywhere with Java installed
```

## Development Tools

### Recommended IDE

- **IntelliJ IDEA** (Community Edition) for backend
- **VS Code** for frontend

### Useful Plugins

- **VS Code**:

  - ES7+ React/Redux/React-Native snippets
  - Thunder Client (API testing)
  - Prettier (code formatter)

- **IntelliJ**:
  - Spring Boot Plugin (built-in)
  - Lombok Plugin (built-in)

### Testing Tools

- **Postman** or **Insomnia**: API testing
- **Browser DevTools**: Frontend debugging
- **Maven**: Running tests (`mvn test`)

## Environment Variables

### Backend (`application.properties`)

```properties
# Server configuration
server.port=8080
server.servlet.context-path=/

# Database (if needed in future)
# spring.datasource.url=jdbc:mysql://localhost:3306/todo
# spring.datasource.username=root
# spring.datasource.password=password

# Logging
logging.level.root=INFO
logging.level.com.example.todo=DEBUG
```

### Frontend (`.env`)

Create file: `frontend/.env`

```
VITE_API_URL=http://localhost:8080
```

Update `todoService.js`:

```javascript
const API_URL = import.meta.env.VITE_API_URL + "/api/todos";
```

## Performance Tips

### Backend

1. Use IDE for better performance
2. Enable incremental compilation
3. Consider using a database for large datasets
4. Profile application for bottlenecks

### Frontend

1. Enable CORS caching
2. Minimize bundle size
3. Use React DevTools to check unnecessary re-renders
4. Consider code-splitting for larger apps

## Security Notes (Development Only)

⚠️ **Important**: These configurations are for **development only**

### Current Setup Issues:

1. CORS allows all headers
2. No authentication/authorization
3. In-memory storage (data loss on restart)
4. No HTTPS/SSL
5. Hardcoded API URLs

### For Production:

1. Implement Spring Security
2. Add authentication (JWT/OAuth)
3. Use proper database (PostgreSQL/MySQL)
4. Enable HTTPS/SSL
5. Restrict CORS origins
6. Add input validation
7. Add API rate limiting

## Getting Help

### Common Resources

- Spring Boot Docs: https://spring.io/projects/spring-boot
- React Docs: https://react.dev
- Maven Docs: https://maven.apache.org/
- Node.js Docs: https://nodejs.org/docs/

### Debugging Steps

1. Check error messages carefully
2. Review logs in terminal
3. Check browser console (F12)
4. Search error online
5. Ask in community forums

## Next Steps

1. ✅ Verify everything is working
2. ✅ Add a few test todos
3. ✅ Test all CRUD operations
4. ✅ Review the code and architecture
5. ✅ Read FRONTEND_GUIDE.md and BACKEND_GUIDE.md
6. ✅ Plan enhancements (database, authentication, etc.)

Happy coding! 🚀
