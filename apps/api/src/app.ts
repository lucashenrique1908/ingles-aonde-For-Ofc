import "reflect-metadata";
import {
  ArgumentsHost,
  ConsoleLogger,
  Catch,
  Controller,
  ExceptionFilter,
  Get,
  HttpException,
  Module,
  ServiceUnavailableException,
  ValidationPipe,
  VersioningType,
} from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import type { Response } from "express";
import { database } from "./database";
import { env } from "./env";

@Catch()
class HttpErrorFilter implements ExceptionFilter {
  catch(error: unknown, host: ArgumentsHost) {
    const status = error instanceof HttpException ? error.getStatus() : 500;
    host
      .switchToHttp()
      .getResponse<Response>()
      .status(status)
      .json({
        statusCode: status,
        message:
          status === 503
            ? "Service unavailable"
            : status >= 500
              ? "Internal server error"
              : "Request rejected",
      });
  }
}

export async function createApp(config = env()) {
  const source = database(config.databaseUrl);
  let connection: Promise<unknown> | undefined;
  @Controller({ path: "", version: "1" })
  class StatusController {
    @Get("health") health() {
      return { status: "ok" };
    }
    @Get("ready") async ready() {
      try {
        if (!source.isInitialized) {
          connection ??= source.initialize().finally(() => {
            connection = undefined;
          });
          await connection;
        }
        await source.query("SELECT key FROM platform_setting LIMIT 0");
        return { status: "ready" };
      } catch {
        throw new ServiceUnavailableException();
      }
    }
  }
  @Module({ controllers: [StatusController] })
  class AppModule {
    async onApplicationShutdown() {
      if (source.isInitialized) await source.destroy();
    }
  }
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({ json: true }),
  });
  app.enableVersioning({ type: VersioningType.URI });
  app.enableShutdownHooks();
  app.use(helmet());
  app.enableCors({
    origin: config.origins,
    methods: ["GET", "OPTIONS"],
    credentials: false,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpErrorFilter());
  if (config.swagger)
    SwaggerModule.setup(
      "docs",
      app,
      SwaggerModule.createDocument(
        app,
        new DocumentBuilder()
          .setTitle("Learning Platform API")
          .setVersion("1")
          .build(),
      ),
    );
  return app;
}
