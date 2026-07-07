import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import compression from "compression";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const corsOrigin = config.get<string>("CORS_ORIGIN") ?? "http://localhost:5173";

  app.setGlobalPrefix("api");
  app.use(helmet());
  app.use(compression());
  app.use(cookieParser());
  app.enableCors({ origin: corsOrigin.split(","), credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));

  const swaggerConfig = new DocumentBuilder()
    .setTitle("STD Business System Enterprise ERP API")
    .setDescription("REST API for multi-branch retail, warehouse, rental, agriculture, finance, and owner dashboards.")
    .setVersion("1.0")
    .addBearerAuth()
    .build();
  SwaggerModule.setup("swagger", app, SwaggerModule.createDocument(app, swaggerConfig));

  await app.listen(config.get<number>("API_PORT") ?? 5088);
}

bootstrap();

