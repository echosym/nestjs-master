# 🤝 Contributing to NestJS Master Template

Bu template'e katkıda bulunmak istediğiniz için teşekkürler! Bu rehber, projeye nasıl katkıda bulunabileceğinizi açıklar.

## 📋 İçindekiler

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Code Style](#code-style)
- [Architecture Guidelines](#architecture-guidelines)

## 📜 Code of Conduct

Bu proje ve katkıda bulunan herkes, açık ve hoşgörülü bir ortamda işbirliği yapmak için [Contributor Covenant](https://www.contributor-covenant.org/) kurallarına uymayı taahhüt eder.

## 🚀 Getting Started

### 1. Repository'yi Fork Edin

GitHub'da bu repository'yi fork edin.

### 2. Local Environment Kurun

```bash
# Repository'yi clone edin
git clone https://github.com/your-username/nestjs-master.git
cd nestjs-master

# Setup script'ini çalıştırın
pnpm run setup
```

### 3. Development Branch Oluşturun

```bash
git checkout -b feature/your-feature-name
```

## 🔄 Development Process

### Clean Architecture Kuralları

Bu proje Clean Architecture prensiplerini takip eder:

1. **Core Layer**: Business logic, entities, use cases
2. **Application Layer**: Services, DTOs, mappers
3. **Infrastructure Layer**: Database, external services
4. **Presentation Layer**: Controllers, guards, interceptors

### Modül Yapısı

Her yeni modül şu yapıyı takip etmelidir:

```
src/modules/your-module/
├── core/
│   ├── entities/           # Domain entities
│   ├── interfaces/         # Repository interfaces
│   └── use-cases/         # Business logic
├── application/
│   ├── services/          # Application services
│   ├── dtos/              # Data transfer objects
│   └── mappers/           # Data mappers
├── infrastructure/
│   └── repositories/      # Repository implementations
├── presentation/
│   └── controllers/       # API controllers
└── your-module.module.ts  # Module definition
```

### Yeni Modül Ekleme

1. Modül klasör yapısını oluşturun
2. Entity'leri tanımlayın
3. Repository interface'lerini oluşturun
4. Use case'leri implement edin
5. Repository implementation'ını yazın
6. DTO'ları oluşturun
7. Service'leri yazın
8. Controller'ları implement edin
9. Module'ü tanımlayın
10. Ana module'e ekleyin

## 📝 Pull Request Process

### 1. Feature Branch Oluşturun

```bash
git checkout -b feature/amazing-feature
```

### 2. Değişikliklerinizi Commit Edin

```bash
git commit -m 'feat: add amazing feature'
```

Commit mesajları [Conventional Commits](https://www.conventionalcommits.org/) formatını takip etmelidir:

- `feat:` Yeni özellik
- `fix:` Bug düzeltmesi
- `docs:` Dokümantasyon değişikliği
- `style:` Kod formatı değişikliği
- `refactor:` Kod refactoring
- `test:` Test ekleme/düzeltme
- `chore:` Build process veya yardımcı araçlar

### 3. Test Edin

```bash
# Linting
pnpm run lint

# Unit tests
pnpm run test

# E2E tests
pnpm run test:e2e

# Build test
pnpm run build
```

### 4. Push Edin

```bash
git push origin feature/amazing-feature
```

### 5. Pull Request Oluşturun

GitHub'da Pull Request oluşturun ve template'i doldurun.

## 🎨 Code Style

### TypeScript

- ESLint ve Prettier kurallarına uyun
- Type safety'yi koruyun
- Interface'leri tercih edin
- Explicit return type'ları kullanın

### NestJS

- Dependency injection kullanın
- Decorator'ları doğru şekilde kullanın
- Module'leri mantıklı şekilde organize edin
- Guard'ları ve interceptor'ları kullanın

### Database

- Prisma schema'yı doğru şekilde güncelleyin
- Migration'ları test edin
- Index'leri optimize edin

## 🏗️ Architecture Guidelines

### SOLID Principles

1. **Single Responsibility**: Her class/module tek bir sorumluluğa sahip olmalı
2. **Open/Closed**: Açık geliştirme, kapalı modifikasyon
3. **Liskov Substitution**: Alt sınıflar üst sınıfların yerine geçebilmeli
4. **Interface Segregation**: Küçük, spesifik interface'ler
5. **Dependency Inversion**: Abstraksiyonlara bağımlılık

### Design Patterns

- **Repository Pattern**: Data access abstraction
- **Use Case Pattern**: Business logic isolation
- **Factory Pattern**: Object creation
- **Observer Pattern**: Event handling

## 🧪 Testing

### Unit Tests

- Her use case için test yazın
- Mock'ları doğru kullanın
- Edge case'leri test edin
- Coverage %80'in üzerinde olmalı

### Integration Tests

- API endpoint'lerini test edin
- Database işlemlerini test edin
- External service'leri mock'layın

### E2E Tests

- Critical user journey'leri test edin
- Real database kullanın
- Authentication flow'ları test edin

## 📚 Documentation

### Code Documentation

- Complex logic'i açıklayın
- API endpoint'leri dokümante edin
- Environment variable'ları açıklayın

### README Updates

- Yeni özellikleri dokümante edin
- Setup instruction'ları güncelleyin
- Example'ları ekleyin

## 🐛 Bug Reports

Bug raporlarken:

1. Issue template'i kullanın
2. Steps to reproduce ekleyin
3. Expected vs actual behavior açıklayın
4. Environment bilgilerini paylaşın
5. Screenshot'lar ekleyin

## ✨ Feature Requests

Feature request yaparken:

1. Feature request template'i kullanın
2. Problem'i açık şekilde tanımlayın
3. Proposed solution açıklayın
4. Use case'leri belirtin
5. Mockup'lar ekleyin

## 📞 Support

Sorularınız için:

- GitHub Issues kullanın
- GitHub Discussions'a katılın
- Email gönderin

## 🙏 Recognition

Katkıda bulunanlar listesi otomatik olarak güncellenir. Teşekkürler!

---

**Not**: Bu template sürekli gelişmektedir. Önerileriniz bizim için değerlidir!
