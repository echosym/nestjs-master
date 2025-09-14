# 📚 API Reference

Bu dokümantasyon, NestJS Master Template'in sağladığı API endpoint'lerini açıklar.

## Base URL

```
Development: http://localhost:4000
Production: https://your-domain.com
```

## Authentication

API, JWT tabanlı authentication kullanır. Protected endpoint'lere erişim için Authorization header'ında token göndermeniz gerekir:

```
Authorization: Bearer <your-jwt-token>
```

## Health Check Endpoints

### GET /health

Uygulama sağlık durumunu kontrol eder.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "services": {
    "database": "healthy",
    "minio": "healthy"
  }
}
```

### GET /health/ready

Uygulamanın hazır olup olmadığını kontrol eder.

**Response:**
```json
{
  "status": "ready",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /health/live

Uygulamanın canlı olup olmadığını kontrol eder.

**Response:**
```json
{
  "status": "alive",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## User Endpoints

### Create User

**POST** `/users`

Yeni bir kullanıcı oluşturur.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "SecurePassword123!",
  "isActive": true
}
```

**Response:**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "fullName": "John Doe",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Responses:**
- `400` - Validation error
- `409` - User with this email already exists

### Get User by ID

**GET** `/users/:id`

Belirtilen ID'ye sahip kullanıcıyı getirir.

**Response:**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "fullName": "John Doe",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Responses:**
- `404` - User not found

### Get All Users (Paginated)

**GET** `/users`

Tüm kullanıcıları sayfalama ile getirir.

**Query Parameters:**
- `page` (optional): Sayfa numarası (default: 1)
- `limit` (optional): Sayfa başına kayıt sayısı (default: 10, max: 100)

**Example:** `/users?page=1&limit=10`

**Response:**
```json
{
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "fullName": "John Doe",
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

### Get All Users (Non-paginated)

**GET** `/users/all`

Tüm kullanıcıları sayfalama olmadan getirir.

**Response:**
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

## Error Handling

API, standart HTTP status kodları ve tutarlı error response formatı kullanır.

### Error Response Format

```json
{
  "statusCode": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/users"
}
```

### Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (Validation errors)
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Internal Server Error

## Rate Limiting

API, rate limiting uygular:
- **Default**: 100 requests per minute per IP
- **Authenticated users**: 1000 requests per minute

Rate limit aşıldığında:
```json
{
  "statusCode": 429,
  "error": "Too Many Requests",
  "message": "Rate limit exceeded"
}
```

## CORS

API, CORS (Cross-Origin Resource Sharing) destekler:
- **Allowed Origins**: Environment variable ile yapılandırılabilir
- **Default**: `http://localhost:3000` (development)

## Swagger Documentation

API dokümantasyonu Swagger UI ile sağlanır:
- **URL**: `/api/docs`
- **Interactive**: Endpoint'leri doğrudan test edebilirsiniz
- **Schema**: Request/response şemalarını görüntüleyebilirsiniz

## Examples

### cURL Examples

#### Create User
```bash
curl -X POST http://localhost:4000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "password": "SecurePassword123!"
  }'
```

#### Get User
```bash
curl -X GET http://localhost:4000/users/123e4567-e89b-12d3-a456-426614174000
```

#### Get Users with Pagination
```bash
curl -X GET "http://localhost:4000/users?page=1&limit=10"
```

### JavaScript Examples

#### Fetch API
```javascript
// Create user
const response = await fetch('http://localhost:4000/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    password: 'SecurePassword123!'
  })
});

const user = await response.json();
```

#### Axios
```javascript
import axios from 'axios';

// Create user
const user = await axios.post('http://localhost:4000/users', {
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  password: 'SecurePassword123!'
});

// Get user
const userData = await axios.get(`http://localhost:4000/users/${userId}`);
```

## SDKs and Libraries

### Official SDKs
- **JavaScript/TypeScript**: [Axios](https://axios-http.com/)
- **Python**: [requests](https://docs.python-requests.org/)
- **Go**: [net/http](https://pkg.go.dev/net/http)

### Code Generation
OpenAPI specification'ı kullanarak client SDK'ları generate edebilirsiniz:

```bash
# OpenAPI spec'i indir
curl http://localhost:4000/api/docs-json > openapi.json

# JavaScript SDK generate et
npx @openapitools/openapi-generator-cli generate \
  -i openapi.json \
  -g javascript \
  -o ./sdk
```

## Changelog

### v1.0.0
- Initial release
- User CRUD operations
- Health check endpoints
- Swagger documentation
- Rate limiting
- CORS support
