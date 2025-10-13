# Build stage
FROM node:24.10.0-alpine AS builder

# Install pnpm
RUN npm install -g pnpm@10.16.1

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Generate Prisma client and build application
RUN pnpm run db:generate && pnpm run build

# Production stage
FROM node:24.10.0-alpine AS production

# Install pnpm
RUN npm install -g pnpm@10.16.1

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install production dependencies
RUN pnpm install --prod --frozen-lockfile

# Copy built application from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Generate Prisma client for production
RUN pnpm run db:generate

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

# Change ownership of the app directory
RUN chown -R nestjs:nodejs /app
USER nestjs

EXPOSE 4000

CMD ["node", "dist/main.js"]
