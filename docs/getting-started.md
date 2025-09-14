# 🚀 Getting Started

Bu rehber, NestJS Master Template'i kullanarak yeni bir proje oluşturma sürecini adım adım açıklar.

## 📋 Ön Gereksinimler

Aşağıdaki araçların sisteminizde yüklü olması gerekir:

- **Node.js** v20.15.1 veya üzeri
- **pnpm** v10.16.1 veya üzeri
- **Docker** ve **Docker Compose**
- **Git**

### Kurulum Kontrolü

```bash
# Node.js versiyonu
node --version

# pnpm versiyonu
pnpm --version

# Docker versiyonu
docker --version

# Git versiyonu
git --version
```

## 🎯 Yeni Proje Oluşturma

### Yöntem 1: GitHub Template Kullanarak

```bash
# GitHub CLI ile
gh repo create your-project-name --template your-username/nestjs-master

# Veya GitHub web interface'i kullanarak
# 1. GitHub'da template repository'ye gidin
# 2. "Use this template" butonuna tıklayın
# 3. Yeni repository oluşturun
```

### Yöntem 2: Clone Ederek

```bash
# Repository'yi clone edin
git clone https://github.com/your-username/nestjs-master.git your-project-name
cd your-project-name

# Git history'yi temizleyin
rm -rf .git
git init
git add .
git commit -m "Initial commit"
```

## ⚙️ Kurulum

### 1. Otomatik Kurulum

Template ile birlikte gelen setup script'ini kullanın:

```bash
pnpm run setup
```

Bu script otomatik olarak:
- Bağımlılıkları yükler
- Environment dosyasını oluşturur
- Prisma client'ı generate eder
- Docker servislerini başlatır
- Database migration'ları çalıştırır

### 2. Manuel Kurulum

Eğer setup script'ini kullanmak istemiyorsanız:

```bash
# Bağımlılıkları yükle
pnpm install

# Environment dosyasını oluştur
cp .env.example .env

# Environment dosyasını düzenle
nano .env

# Prisma client generate et
pnpm run db:generate

# Docker servisleri başlat
pnpm run docker:dev

# Database migration çalıştır
pnpm run db:push
```

## 🔧 Environment Yapılandırması

`.env` dosyasını düzenleyerek gerekli değişkenleri ayarlayın:

```bash
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nestjs_master_db?schema=public"

# Application
PORT=4000
NODE_ENV=development

# JWT (güçlü secret'lar kullanın)
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key

# MinIO
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=your-secure-minio-password
```

## 🚀 Uygulamayı Başlatma

### Development Mode

```bash
# Development server başlat
pnpm run start:dev

# Debug mode
pnpm run start:debug

# Production build
pnpm run build
pnpm run start:prod
```

### Docker ile

```bash
# Development environment
pnpm run docker:dev

# Production environment
pnpm run docker:prod

# Servisleri durdur
pnpm run docker:down
```

## 🌐 Erişim Adresleri

Uygulama başlatıldıktan sonra aşağıdaki adreslere erişebilirsiniz:

- **API**: http://localhost:4000
- **Swagger Documentation**: http://localhost:4000/api/docs
- **Health Check**: http://localhost:4000/health
- **MinIO Console**: http://localhost:9001

## 🧪 Test Etme

```bash
# Unit testler
pnpm run test

# Test coverage
pnpm run test:cov

# E2E testler
pnpm run test:e2e

# Watch mode
pnpm run test:watch
```

## 📊 Database İşlemleri

```bash
# Migration oluştur
pnpm run db:migrate

# Schema'yı push et (development)
pnpm run db:push

# Prisma Studio aç
pnpm run db:studio

# Seed data ekle
pnpm run db:seed
```

## 🏗️ İlk Modülünüzü Oluşturun

Template'de User modülü örnek olarak bulunur. Yeni bir modül oluşturmak için:

### 1. Modül Yapısını Oluşturun

```bash
mkdir -p src/modules/product/{core,application,infrastructure,presentation}
mkdir -p src/modules/product/core/{entities,interfaces,use-cases}
mkdir -p src/modules/product/application/{services,dtos,mappers}
mkdir -p src/modules/product/infrastructure/repositories
mkdir -p src/modules/product/presentation/controllers
```

### 2. Entity Oluşturun

```typescript
// src/modules/product/core/entities/product.entity.ts
import { BaseEntity } from '../../../../core/entities/base.entity';

export class Product extends BaseEntity {
  constructor(
    public readonly name: string,
    public readonly price: number,
    id?: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
  }
}
```

### 3. Prisma Schema'ya Ekleyin

```prisma
// prisma/schema.prisma
model Product {
  id        String   @id @default(uuid())
  name      String
  price     Float
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("products")
}
```

### 4. Migration Çalıştırın

```bash
pnpm run db:migrate
```

## 🔍 Troubleshooting

### Yaygın Sorunlar

#### Port Zaten Kullanımda
```bash
# Port'u kullanan process'i bul
lsof -ti:4000

# Process'i sonlandır
kill -9 <PID>
```

#### Database Bağlantı Hatası
```bash
# Docker servislerini kontrol et
docker ps

# PostgreSQL'i yeniden başlat
docker-compose -f docker-compose.dev.yml restart postgres
```

#### Prisma Client Hatası
```bash
# Client'ı yeniden generate et
pnpm run db:generate

# Node modules'ü temizle
rm -rf node_modules
pnpm install
```

### Logları İnceleme

```bash
# Uygulama logları
pnpm run docker:logs:app

# Tüm servis logları
pnpm run docker:logs

# Belirli bir servis
docker-compose -f docker-compose.dev.yml logs postgres
```

## 📚 Sonraki Adımlar

1. **Authentication** modülünü inceleyin
2. **Authorization** guards'ları ekleyin
3. **File upload** özelliğini implement edin
4. **Caching** stratejilerini uygulayın
5. **Monitoring** ve **logging** ekleyin

## 🆘 Yardım

- **Documentation**: [docs/](docs/) klasörünü inceleyin
- **Issues**: GitHub Issues'da sorun bildirin
- **Discussions**: GitHub Discussions'da tartışın

---

**Tebrikler!** 🎉 NestJS Master Template ile projenizi başarıyla oluşturdunuz. Happy coding! 🚀
