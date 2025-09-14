# 🚀 NestJS Master Template

Clean Architecture, modüler yapı ve SOLID prensiplerine uygun olarak geliştirilmiş **NestJS Master Template** projesi. Bu template, yeni projelerinizi hızlı ve profesyonel bir şekilde başlatmanız için tasarlanmıştır.

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)

## ✨ Özellikler

### 🏗️ **Clean Architecture**
- **Core Layer**: Business entities, interfaces, use cases
- **Application Layer**: Services, DTOs, mappers
- **Infrastructure Layer**: Database, external services
- **Presentation Layer**: Controllers, guards, interceptors
- **Modular Structure**: Her modül kendi içinde bağımsız

### 🛠️ **Teknoloji Stack**
- **Backend**: NestJS 11.x + TypeScript
- **Database**: PostgreSQL 17 + Prisma ORM
- **Cache**: Redis 7
- **Storage**: MinIO (S3 Compatible)
- **Documentation**: Swagger/OpenAPI
- **Containerization**: Docker & Docker Compose
- **Package Manager**: pnpm

### 🔧 **Development Features**
- ✅ Hot reload development
- ✅ Database migrations
- ✅ API documentation
- ✅ Health checks
- ✅ Validation pipes
- ✅ CORS configuration
- ✅ Environment management
- ✅ Docker development environment

## 🚀 Hızlı Başlangıç

### 1. Template'i Kullan

Bu template'i kullanarak yeni bir proje oluşturun:

```bash
# GitHub'dan template olarak kullan
gh repo create your-project-name --template your-username/nestjs-master

# Veya clone edin
git clone https://github.com/your-username/nestjs-master.git your-project-name
cd your-project-name
```

### 2. Bağımlılıkları Yükle

```bash
# pnpm kullanarak bağımlılıkları yükle
pnpm install
```

### 3. Environment Yapılandırması

```bash
# Environment dosyasını oluştur
cp .env.example .env

# .env dosyasını düzenle
nano .env
```

### 4. Development Environment Başlat

```bash
# Docker ile tüm servisleri başlat
pnpm run docker:dev

# Veya sadece database servisleri
docker-compose -f docker-compose.dev.yml up -d postgres redis minio
```

### 5. Database Setup

```bash
# Prisma client generate et
pnpm run db:generate

# Database migration çalıştır
pnpm run db:migrate
```

### 6. Uygulamayı Başlat

```bash
# Development mode'da başlat
pnpm run start:dev
```

## 📁 Proje Yapısı

```
src/
├── core/                           # Shared core components
│   ├── entities/                   # Base entities
│   ├── interfaces/                 # Repository interfaces
│   ├── use-cases/                  # Base use cases
│   └── exceptions/                 # Custom exceptions
├── modules/                        # Feature modules
│   └── user/                       # User module (example)
│       ├── core/                   # User business logic
│       │   ├── entities/           # User entity
│       │   ├── interfaces/         # User repository interface
│       │   └── use-cases/          # User use cases
│       ├── application/            # User application layer
│       │   ├── services/           # User services
│       │   ├── dtos/               # Data transfer objects
│       │   └── mappers/            # Data mappers
│       ├── infrastructure/         # User infrastructure
│       │   └── repositories/       # User repository implementation
│       ├── presentation/           # User presentation layer
│       │   └── controllers/        # User controllers
│       └── user.module.ts          # User module
├── infrastructure/                 # Infrastructure layer
│   ├── database/                   # Database configuration
│   └── external-services/          # External services (MinIO, etc.)
├── shared/                         # Shared utilities
│   ├── health/                     # Health check endpoints
│   ├── constants/                  # Application constants
│   ├── types/                      # Shared types
│   └── utils/                      # Utility functions
└── app.module.ts                   # Main application module
```

## 🐳 Docker Services

| Service | Port | Description |
|---------|------|-------------|
| **API** | 4000 | NestJS Application |
| **PostgreSQL** | 5432 | Primary Database |
| **Redis** | 6379 | Cache & Session Store |
| **MinIO** | 9000 | Object Storage API |
| **MinIO Console** | 9001 | Object Storage UI |

## 📚 API Documentation

Uygulama çalıştıktan sonra Swagger dokümantasyonuna erişin:

- **Swagger UI**: http://localhost:4000/api/docs
- **Health Check**: http://localhost:4000/health
- **MinIO Console**: http://localhost:9001

## 🛠️ Available Scripts

### Development
```bash
pnpm run start:dev          # Development server
pnpm run start:debug        # Debug mode
pnpm run build              # Build for production
pnpm run start:prod         # Production server
```

### Database
```bash
pnpm run db:generate        # Generate Prisma client
pnpm run db:migrate         # Run migrations
pnpm run db:push            # Push schema changes
pnpm run db:studio          # Open Prisma Studio
pnpm run db:seed            # Seed database
```

### Docker
```bash
pnpm run docker:dev         # Start development environment
pnpm run docker:dev:build   # Build and start dev environment
pnpm run docker:down        # Stop development environment
pnpm run docker:prod        # Start production environment
pnpm run docker:logs        # View logs
```

### Testing
```bash
pnpm run test               # Unit tests
pnpm run test:watch         # Watch mode
pnpm run test:cov           # Coverage report
pnpm run test:e2e           # End-to-end tests
```

## 🏗️ Yeni Modül Ekleme

### 1. Modül Klasör Yapısını Oluştur

```bash
mkdir -p src/modules/your-module/{core,application,infrastructure,presentation}
mkdir -p src/modules/your-module/core/{entities,interfaces,use-cases}
mkdir -p src/modules/your-module/application/{services,dtos,mappers}
mkdir -p src/modules/your-module/infrastructure/repositories
mkdir -p src/modules/your-module/presentation/controllers
```

### 2. Entity Oluştur

```typescript
// src/modules/your-module/core/entities/your-entity.ts
import { BaseEntity } from './base.entity';

export class YourEntity extends BaseEntity {
  constructor(
    public readonly name: string,
    id?: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
  }
}
```

### 3. Repository Interface

```typescript
// src/modules/your-module/core/interfaces/your-repository.interface.ts
import { YourEntity } from '../entities/your-entity';

export interface YourRepositoryInterface {
  findById(id: string): Promise<YourEntity | null>;
  create(data: any): Promise<YourEntity>;
  // ... other methods
}
```

### 4. Use Case

```typescript
// src/modules/your-module/core/use-cases/create-your-entity.use-case.ts
import { Injectable, Inject } from '@nestjs/common';
import { BaseUseCase } from '../../../../core/use-cases/base.use-case';

export interface CreateYourEntityRequest {
  name: string;
}

export interface CreateYourEntityResponse {
  entity: YourEntity;
}

@Injectable()
export class CreateYourEntityUseCase extends BaseUseCase<CreateYourEntityRequest, CreateYourEntityResponse> {
  constructor(@Inject('YourRepositoryInterface') private readonly repository: YourRepositoryInterface) {
    super();
  }

  async execute(request: CreateYourEntityRequest): Promise<CreateYourEntityResponse> {
    // Implementation here
  }
}
```

### 5. Module Oluştur

```typescript
// src/modules/your-module/your-module.ts
import { Module } from '@nestjs/common';
import { YourController } from './presentation/controllers/your.controller';
import { YourService } from './application/services/your.service';
import { CreateYourEntityUseCase } from './core/use-cases/create-your-entity.use-case';
import { YourRepositoryImpl } from './infrastructure/repositories/your-repository.impl';

@Module({
  controllers: [YourController],
  providers: [
    YourService,
    CreateYourEntityUseCase,
    {
      provide: 'YourRepositoryInterface',
      useClass: YourRepositoryImpl,
    },
  ],
  exports: [YourService],
})
export class YourModule {}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | - |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `MINIO_ENDPOINT` | MinIO endpoint | `localhost` |
| `MINIO_ACCESS_KEY` | MinIO access key | `minioadmin` |
| `MINIO_SECRET_KEY` | MinIO secret key | `minioadmin123` |
| `JWT_SECRET` | JWT secret key | - |
| `PORT` | Application port | `4000` |

### Database Schema

Prisma schema dosyası `prisma/schema.prisma` konumunda bulunur. Yeni modeller eklemek için:

```bash
# Yeni migration oluştur
pnpm run db:migrate

# Schema'yı database'e push et (development)
pnpm run db:push
```

## 🧪 Testing

Proje Jest testing framework'ü ile gelir:

```bash
# Tüm testleri çalıştır
pnpm run test

# Test coverage raporu
pnpm run test:cov

# E2E testler
pnpm run test:e2e
```

## 🚀 Production Deployment

### Docker ile Production

```bash
# Production build
docker-compose up -d

# Environment variables ile
POSTGRES_PASSWORD=secure_password MINIO_ROOT_PASSWORD=secure_password docker-compose up -d
```

### Manual Deployment

```bash
# Build
pnpm run build

# Production'da çalıştır
pnpm run start:prod
```

## 📖 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add some amazing feature'`)
4. Branch'i push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🆘 Destek

- 📧 **Email**: your-email@example.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-username/nestjs-master/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/your-username/nestjs-master/discussions)

## 🙏 Teşekkürler

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [Docker](https://www.docker.com/) - Containerization platform

---

⭐ **Bu template'i beğendiyseniz yıldız vermeyi unutmayın!**

Made with ❤️ by [Your Name](https://github.com/your-username)