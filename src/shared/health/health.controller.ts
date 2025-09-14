import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PrismaService } from '../../infrastructure/database/prisma.service';
import { MinioService } from '../../infrastructure/external-services/minio.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly minio: MinioService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Service is healthy',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ok' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        services: {
          type: 'object',
          properties: {
            database: { type: 'string', example: 'healthy' },
            minio: { type: 'string', example: 'healthy' },
          },
        },
      },
    },
  })
  async checkHealth() {
    const timestamp = new Date().toISOString();

    const services = {
      database: 'healthy',
      minio: 'healthy',
    };

    try {
      // Check database connection
      await this.prisma.$queryRaw`SELECT 1`;
    } catch (error) {
      services.database = 'unhealthy';
    }

    try {
      // Check MinIO connection
      await this.minio.listFiles();
    } catch (error) {
      services.minio = 'unhealthy';
    }

    return {
      status: 'ok',
      timestamp,
      services,
    };
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Service is ready',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ready' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
      },
    },
  })
  async checkReady() {
    return {
      status: 'ready',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('live')
  @ApiOperation({ summary: 'Liveness check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Service is alive',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'alive' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
      },
    },
  })
  async checkLive() {
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
    };
  }
}
