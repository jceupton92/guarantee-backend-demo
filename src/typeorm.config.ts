import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { User } from './user/user.entity';
import { Event } from './event/event.entity';
import { Compliance } from './compliance/compliance.entity';
import { TimelineStep } from './timeline/timeline-step.entity';
import { Media } from './media/media.entity';

dotenv.config();

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10), // fallback added
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'guarantee',
  entities: [User, Event, Compliance, TimelineStep, Media],
  synchronize: true, // dev only
  logging: true,
};
