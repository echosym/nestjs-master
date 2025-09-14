# 🏗️ Architecture Documentation

## Overview

Bu proje Clean Architecture prensiplerine uygun olarak tasarlanmıştır. Her katman kendi sorumluluğuna sahiptir ve katmanlar arası bağımlılıklar sıkı kontrol altındadır.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Presentation Layer"
        A[Controllers]
        B[Guards]
        C[Interceptors]
        D[Middleware]
    end
    
    subgraph "Application Layer"
        E[Services]
        F[DTOs]
        G[Mappers]
    end
    
    subgraph "Core Layer"
        H[Entities]
        I[Use Cases]
        J[Interfaces]
        K[Exceptions]
    end
    
    subgraph "Infrastructure Layer"
        L[Database]
        M[External Services]
        N[Repositories]
    end
    
    A --> E
    E --> I
    I --> J
    N --> L
    N --> M
    I --> H
```

## Layer Responsibilities

### 🎯 Core Layer (Business Logic)

**Amaç**: İş kurallarını ve domain logic'i içerir.

**İçerik**:
- **Entities**: Domain modelleri ve business rules
- **Use Cases**: Business logic'in implementasyonu
- **Interfaces**: Repository ve service kontratları
- **Exceptions**: Domain-specific exception'lar

**Bağımlılıklar**: Hiçbir dış katmana bağımlı değil

### 🔧 Application Layer (Application Logic)

**Amaç**: Use case'leri koordine eder ve application-specific logic'i içerir.

**İçerik**:
- **Services**: Application workflow'ları
- **DTOs**: Data transfer objects
- **Mappers**: Entity-DTO dönüşümleri

**Bağımlılıklar**: Sadece Core katmanına bağımlı

### 🌐 Presentation Layer (Interface)

**Amaç**: External interface'leri (API, Web, CLI) handle eder.

**İçerik**:
- **Controllers**: HTTP request/response handling
- **Guards**: Authentication/authorization
- **Interceptors**: Request/response processing
- **Middleware**: Cross-cutting concerns

**Bağımlılıklar**: Application katmanına bağımlı

### 🗄️ Infrastructure Layer (External Concerns)

**Amaç**: External sistemlerle iletişimi sağlar.

**İçerik**:
- **Database**: Prisma ORM ve database operations
- **External Services**: MinIO, Redis, third-party APIs
- **Repositories**: Data access implementations

**Bağımlılıklar**: Core katmanındaki interface'lere implementasyon sağlar

## Module Structure

Her modül kendi içinde Clean Architecture katmanlarına sahiptir:

```
modules/
└── user/
    ├── core/                    # Business logic
    │   ├── entities/           # User entity
    │   ├── interfaces/         # User repository interface
    │   └── use-cases/          # CreateUser, GetUser, etc.
    ├── application/            # Application logic
    │   ├── services/           # User service
    │   ├── dtos/               # CreateUserDto, UserResponseDto
    │   └── mappers/            # User mapper
    ├── infrastructure/         # External concerns
    │   └── repositories/       # User repository implementation
    ├── presentation/           # Interface layer
    │   └── controllers/        # User controller
    └── user.module.ts          # Module definition
```

## Dependency Flow

```mermaid
graph LR
    A[Presentation] --> B[Application]
    B --> C[Core]
    D[Infrastructure] --> C
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
```

**Kural**: Bağımlılıklar her zaman içeriye doğru akmalıdır.

## Design Patterns

### Repository Pattern

```typescript
// Interface (Core)
interface UserRepositoryInterface {
  findById(id: string): Promise<User | null>;
  create(user: CreateUserRequest): Promise<User>;
}

// Implementation (Infrastructure)
@Injectable()
export class UserRepositoryImpl implements UserRepositoryInterface {
  // Prisma implementation
}
```

### Use Case Pattern

```typescript
@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('UserRepositoryInterface') 
    private readonly userRepository: UserRepositoryInterface
  ) {}

  async execute(request: CreateUserRequest): Promise<CreateUserResponse> {
    // Business logic
  }
}
```

### Dependency Injection

```typescript
@Module({
  providers: [
    {
      provide: 'UserRepositoryInterface',
      useClass: UserRepositoryImpl,
    },
  ],
})
export class UserModule {}
```

## Data Flow

### Request Flow

1. **HTTP Request** → Controller
2. **Controller** → Service
3. **Service** → Use Case
4. **Use Case** → Repository Interface
5. **Repository** → Database

### Response Flow

1. **Database** → Repository
2. **Repository** → Use Case
3. **Use Case** → Service
4. **Service** → Mapper
5. **Mapper** → Controller
6. **Controller** → HTTP Response

## Benefits

### ✅ Maintainability
- Her katmanın sorumluluğu net
- Değişiklikler izole edilir
- Kod tekrarı azalır

### ✅ Testability
- Her katman bağımsız test edilebilir
- Mock'lar kolayca oluşturulur
- Unit test coverage yüksek

### ✅ Scalability
- Yeni modüller kolayca eklenir
- Mevcut kod etkilenmez
- Team collaboration artar

### ✅ Flexibility
- Infrastructure değişiklikleri kolay
- Technology stack esnek
- Business logic korunur

## Best Practices

### 🎯 Core Layer
- Pure functions kullanın
- External dependencies'den kaçının
- Business rules'u entity'lerde tutun

### 🔧 Application Layer
- Use case'leri küçük tutun
- Single responsibility principle
- Transaction boundaries tanımlayın

### 🌐 Presentation Layer
- Input validation yapın
- Error handling implement edin
- Response format'ını standardize edin

### 🗄️ Infrastructure Layer
- Database operations'ları optimize edin
- Connection pooling kullanın
- Retry mechanisms implement edin

## Common Pitfalls

### ❌ Circular Dependencies
- Katmanlar arası circular dependency'lerden kaçının
- Interface'leri doğru kullanın

### ❌ Fat Controllers
- Business logic'i controller'larda tutmayın
- Use case'leri kullanın

### ❌ Leaky Abstractions
- Interface'leri doğru tanımlayın
- Implementation details'leri expose etmeyin

### ❌ God Objects
- Single responsibility principle'ı takip edin
- Large classes'ları bölün
