# API Testing Guide

## Testing Tools

### Option 1: cURL (Command Line)

```bash
# Usually pre-installed on Mac/Linux
# Windows 10+ has curl built-in
curl --version  # Verify
```

### Option 2: Postman

- Download: https://www.postman.com/downloads/
- Free desktop application
- User-friendly GUI
- Collections for organizing requests

### Option 3: Insomnia

- Download: https://insomnia.rest/
- Similar to Postman
- Open source option available

### Option 4: VS Code Extension

- Install "Thunder Client" extension
- Integrated REST client
- Lightweight alternative

## Testing Workflow

1. Start backend: `mvn spring-boot:run`
2. Verify it's running: `curl http://localhost:8080/api/todos`
3. Run test requests below
4. Verify responses

## cURL Test Requests

### 1. Get All Todos (Empty at Start)

```bash
curl http://localhost:8080/api/todos
```

**Expected Response:**

```json
[]
```

### 2. Create First Todo

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Spring Boot","completed":false}'
```

**Expected Response (201 Created):**

```json
{ "id": 1, "title": "Learn Spring Boot", "completed": false }
```

### 3. Create Second Todo

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn React","completed":false}'
```

**Expected Response (201 Created):**

```json
{ "id": 2, "title": "Learn React", "completed": false }
```

### 4. Get All Todos (Should Have 2 Now)

```bash
curl http://localhost:8080/api/todos
```

**Expected Response:**

```json
[
  { "id": 1, "title": "Learn Spring Boot", "completed": false },
  { "id": 2, "title": "Learn React", "completed": false }
]
```

### 5. Get Specific Todo

```bash
curl http://localhost:8080/api/todos/1
```

**Expected Response (200 OK):**

```json
{ "id": 1, "title": "Learn Spring Boot", "completed": false }
```

### 6. Get Non-Existent Todo

```bash
curl http://localhost:8080/api/todos/999
```

**Expected Response (404 Not Found):**

```
(empty response with 404 status)
```

### 7. Update Todo (Mark as Completed)

```bash
curl -X PUT http://localhost:8080/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Spring Boot","completed":true}'
```

**Expected Response (200 OK):**

```json
{ "id": 1, "title": "Learn Spring Boot", "completed": true }
```

### 8. Update Todo (Change Title)

```bash
curl -X PUT http://localhost:8080/api/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn React and Redux","completed":false}'
```

**Expected Response (200 OK):**

```json
{ "id": 2, "title": "Learn React and Redux", "completed": false }
```

### 9. Delete Todo

```bash
curl -X DELETE http://localhost:8080/api/todos/1
```

**Expected Response (204 No Content):**

```
(empty response with 204 status)
```

### 10. Verify Deletion (Get All - Should Have 1 Now)

```bash
curl http://localhost:8080/api/todos
```

**Expected Response:**

```json
[{ "id": 2, "title": "Learn React and Redux", "completed": false }]
```

### 11. Delete Non-Existent Todo

```bash
curl -X DELETE http://localhost:8080/api/todos/999
```

**Expected Response (404 Not Found):**

```
(empty response with 404 status)
```

### 12. Delete All Todos

```bash
curl -X DELETE http://localhost:8080/api/todos
```

**Expected Response (204 No Content):**

```
(empty response with 204 status)
```

### 13. Verify All Deleted (Get All - Should Be Empty)

```bash
curl http://localhost:8080/api/todos
```

**Expected Response:**

```json
[]
```

## Postman Testing Steps

### 1. Create New Collection

- Click "Collections"
- Click "+ New"
- Name it "TODO API"

### 2. Create Environment

- Click "Environments"
- Click "+ New"
- Add variable: `base_url` = `http://localhost:8080`

### 3. Create Request: Get All

- Request name: "Get All Todos"
- Method: GET
- URL: `{{base_url}}/api/todos`
- Send
- Expected: 200 OK, empty array

### 4. Create Request: Create

- Request name: "Create Todo"
- Method: POST
- URL: `{{base_url}}/api/todos`
- Tab "Body" → Raw → JSON
- Body:

```json
{
  "title": "Test Todo",
  "completed": false
}
```

- Send
- Expected: 201 Created

### 5. Create Request: Get Specific

- Request name: "Get Todo by ID"
- Method: GET
- URL: `{{base_url}}/api/todos/1`
- Send
- Expected: 200 OK

### 6. Create Request: Update

- Request name: "Update Todo"
- Method: PUT
- URL: `{{base_url}}/api/todos/1`
- Body:

```json
{
  "title": "Updated Title",
  "completed": true
}
```

- Send
- Expected: 200 OK

### 7. Create Request: Delete

- Request name: "Delete Todo"
- Method: DELETE
- URL: `{{base_url}}/api/todos/1`
- Send
- Expected: 204 No Content

### 8. Create Request: Delete All

- Request name: "Delete All Todos"
- Method: DELETE
- URL: `{{base_url}}/api/todos`
- Send
- Expected: 204 No Content

## Full Test Sequence Script

**Save as `test_api.sh` (Mac/Linux/Git Bash):**

```bash
#!/bin/bash

API_URL="http://localhost:8080/api/todos"

echo "=== Starting API Tests ==="
echo ""

echo "1. Get All Todos (should be empty)"
curl $API_URL
echo -e "\n\n"

echo "2. Create First Todo"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Spring Boot","completed":false}'
echo -e "\n\n"

echo "3. Create Second Todo"
curl -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn React","completed":false}'
echo -e "\n\n"

echo "4. Get All Todos"
curl $API_URL
echo -e "\n\n"

echo "5. Get Todo by ID (1)"
curl $API_URL/1
echo -e "\n\n"

echo "6. Update Todo 1"
curl -X PUT $API_URL/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
echo -e "\n\n"

echo "7. Delete Todo 1"
curl -X DELETE $API_URL/1
echo -e "\n\n"

echo "8. Get All Todos (should have 1)"
curl $API_URL
echo -e "\n\n"

echo "=== Tests Complete ==="
```

**Run:**

```bash
bash test_api.sh
```

## Batch Testing with Variables

### Windows Batch Script (`test_api.bat`)

```batch
@echo off
setlocal enabledelayedexpansion

set API_URL=http://localhost:8080/api/todos

echo === Starting API Tests ===
echo.

echo 1. Get All Todos
curl %API_URL%
echo.
echo.

echo 2. Create Todo
curl -X POST %API_URL% ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Learn Spring\",\"completed\":false}"
echo.
echo.

echo === Tests Complete ===
pause
```

## Response Status Codes Verification

**Check HTTP Status:**

```bash
# Show status code only
curl -o /dev/null -s -w "%{http_code}" http://localhost:8080/api/todos
# Output: 200

# Show full response with headers
curl -i http://localhost:8080/api/todos
```

## Pretty Print JSON Responses

### Using jq (Windows/Mac/Linux)

```bash
# Install jq first
# Then use:
curl http://localhost:8080/api/todos | jq

# Pretty output:
curl http://localhost:8080/api/todos | jq '.'

# Get specific field:
curl http://localhost:8080/api/todos | jq '.[0].title'
```

### Using Python

```bash
# Python has json module
curl http://localhost:8080/api/todos | python -m json.tool
```

## Performance Testing

### Measure Response Time

```bash
# Show timing information
curl -w "\nTime: %{time_total}s\n" http://localhost:8080/api/todos

# Detailed timing
curl -w "
  Time to connect: %{time_connect}s
  Time to first byte: %{time_starttransfer}s
  Total time: %{time_total}s\n" \
  http://localhost:8080/api/todos
```

### Load Testing (Create Multiple Todos)

```bash
# Create 100 todos
for i in {1..100}; do
  curl -X POST http://localhost:8080/api/todos \
    -H "Content-Type: application/json" \
    -d "{\"title\":\"Todo $i\",\"completed\":false}"
done

# Get all (check count)
curl http://localhost:8080/api/todos | jq 'length'
```

## Error Testing

### Test Invalid Requests

**Missing Required Fields:**

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: 400 Bad Request
```

**Invalid JSON:**

```bash
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{invalid json}'
# Expected: 400 Bad Request
```

**Not Found:**

```bash
curl http://localhost:8080/api/todos/99999
# Expected: 404 Not Found
```

## API Response Validation

### Check Response Headers

```bash
curl -i http://localhost:8080/api/todos
# Should include:
# Content-Type: application/json
# Content-Length: ...
# Date: ...
```

### Validate JSON Schema

```bash
# Using online validator or tools
# Verify response has correct structure:
{
  "id": number,
  "title": string,
  "completed": boolean
}
```

## Integration with Frontend

### Test CORS Headers

```bash
# Check if CORS headers are present
curl -i -H "Origin: http://localhost:3000" \
  http://localhost:8080/api/todos
```

**Expected Headers:**

```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: *
```

## Automated Testing Script

**JavaScript (Node.js):**

```javascript
// test_api.js
const axios = require("axios");

const API_URL = "http://localhost:8080/api/todos";

async function runTests() {
  console.log("=== API Tests ===");

  try {
    // Create
    const created = await axios.post(API_URL, {
      title: "Test Todo",
      completed: false,
    });
    console.log("✓ Create:", created.data);

    // Get All
    const all = await axios.get(API_URL);
    console.log("✓ Get All:", all.data);

    // Update
    const updated = await axios.put(`${API_URL}/${created.data.id}`, {
      completed: true,
    });
    console.log("✓ Update:", updated.data);

    // Delete
    await axios.delete(`${API_URL}/${created.data.id}`);
    console.log("✓ Delete: Success");
  } catch (error) {
    console.error("✗ Error:", error.message);
  }
}

runTests();
```

**Run:**

```bash
npm install axios
node test_api.js
```

## Troubleshooting Test Failures

| Error              | Solution                 |
| ------------------ | ------------------------ |
| Connection refused | Backend not running      |
| 404 Not Found      | Wrong URL or endpoint    |
| 400 Bad Request    | Invalid JSON format      |
| 500 Server Error   | Check backend logs       |
| CORS error         | Check CORS configuration |
| Empty response     | Check response type      |

## Performance Benchmarks

**Expected Response Times:**

- GET (read): < 10ms
- POST (create): < 15ms
- PUT (update): < 10ms
- DELETE (delete): < 10ms

**Current Limits:**

- In-memory storage: ~1000 todos before slowdown
- API calls: Can handle 100+ requests/sec

---

**Ready to test? Start with the basic cURL requests above!**
