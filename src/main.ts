import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import * as net from 'net';

dotenv.config();

async function getAvailablePort(startPort: number): Promise<number> {
  function checkPort(port: number): Promise<boolean> {
    return new Promise((resolve) => {
      const server = net.createServer();
      server.once('error', () => resolve(false));
      server.once('listening', () => {
        server.close();
        resolve(true);
      });
      server.listen(port);
    });
  }

  let port = startPort;
  while (!(await checkPort(port))) {
    port++;
  }
  return port;
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
  const availablePort = await getAvailablePort(port);

  await app.listen(availablePort);
  console.log(`🚀 Application is running on: http://localhost:${availablePort}`);
}

bootstrap().catch((err) => {
  console.error('❌ Failed to start application:', err);
  process.exit(1);
});
