import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { AppModule } from './app.module.js';

async function generateOpenApi() {
  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

  try {
    const config = new DocumentBuilder()
      .setTitle('User API')
      .setDescription('User management REST API')
      .setVersion('1.0.0')
      .setOpenAPIVersion('3.1.0')
      .build();

    const document = SwaggerModule.createDocument(app, config);

    const outputDir = resolve(process.cwd(), 'contracts');

    mkdirSync(outputDir, {
      recursive: true,
    });

    writeFileSync(
      resolve(outputDir, 'openapi.json'),
      JSON.stringify(document, null, 2) + '\n',
      'utf8',
    );

    console.log('OpenAPI generated successfully');
  } finally {
    await app.close();
  }
}

generateOpenApi().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
