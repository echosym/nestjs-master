#!/bin/bash

# NestJS Master Template Setup Script
# Bu script yeni bir proje kurulumu için kullanılır

set -e

echo "🚀 NestJS Master Template Setup başlatılıyor..."

# Renk kodları
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonksiyonlar
print_step() {
    echo -e "${BLUE}📋 $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Node.js versiyonu kontrolü
print_step "Node.js versiyonu kontrol ediliyor..."
if ! command -v node &> /dev/null; then
    print_error "Node.js yüklü değil. Lütfen Node.js 20.15.1+ yükleyin."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="20.15.1"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" = "$REQUIRED_VERSION" ]; then
    print_success "Node.js versiyonu uygun: $NODE_VERSION"
else
    print_error "Node.js versiyonu uygun değil. Gerekli: $REQUIRED_VERSION, Mevcut: $NODE_VERSION"
    exit 1
fi

# pnpm kontrolü
print_step "pnpm kontrol ediliyor..."
if ! command -v pnpm &> /dev/null; then
    print_warning "pnpm yüklü değil. Yükleniyor..."
    npm install -g pnpm@10.16.1
fi

PNPM_VERSION=$(pnpm -v)
print_success "pnpm versiyonu: $PNPM_VERSION"

# Docker kontrolü
print_step "Docker kontrol ediliyor..."
if ! command -v docker &> /dev/null; then
    print_warning "Docker yüklü değil. Lütfen Docker'ı yükleyin."
else
    print_success "Docker yüklü"
fi

# Bağımlılıkları yükle
print_step "Bağımlılıklar yükleniyor..."
pnpm install
print_success "Bağımlılıklar yüklendi"

# Environment dosyası oluştur
print_step "Environment dosyası oluşturuluyor..."
if [ ! -f .env ]; then
    cp .env.example .env
    print_success ".env dosyası oluşturuldu"
    print_warning "Lütfen .env dosyasını düzenleyin"
else
    print_success ".env dosyası zaten mevcut"
fi

# Prisma client generate
print_step "Prisma client generate ediliyor..."
pnpm run db:generate
print_success "Prisma client generate edildi"

# Docker servisleri başlat
print_step "Docker servisleri başlatılıyor..."
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    pnpm run docker:dev
    print_success "Docker servisleri başlatıldı"
    
    # Servislerin hazır olmasını bekle
    print_step "Servislerin hazır olması bekleniyor..."
    sleep 10
    
    # Database migration
    print_step "Database migration çalıştırılıyor..."
    pnpm run db:push
    print_success "Database migration tamamlandı"
else
    print_warning "Docker yüklü değil. Manuel olarak database kurulumu yapın."
fi

echo ""
print_success "🎉 Setup tamamlandı!"
echo ""
echo "📋 Sonraki adımlar:"
echo "1. .env dosyasını düzenleyin"
echo "2. pnpm run start:dev ile uygulamayı başlatın"
echo "3. http://localhost:4000/api/docs adresinden API dokümantasyonuna erişin"
echo ""
echo "🐳 Docker komutları:"
echo "- pnpm run docker:dev     # Development environment başlat"
echo "- pnpm run docker:down    # Docker servisleri durdur"
echo "- pnpm run docker:logs    # Logları görüntüle"
echo ""
echo "📚 Daha fazla bilgi için README.md dosyasını okuyun"
