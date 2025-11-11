import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cors from 'cors';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors());
  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('CIONA – Rutas Neiva')
    .setDescription('Catálogo de líneas, paraderos, recorridos y horarios (sin tiempo real)')
    .setVersion('1.1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT || 3000);
  console.log(`CIONA rutas sin DB en puerto ${process.env.PORT || 3000}`);
}
bootstrap();
