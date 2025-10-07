import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './event/event.entity';
import { Compliance } from './compliance/compliance.entity';
import { TimelineStep } from './timeline/timeline-step.entity';
import { Media } from './media/media.entity';
import { User } from './user/user.entity';
import { ComplianceModule } from './compliance/compliance.module';
import { EventModule } from './event/event.module';
import { TimelineModule } from './timeline/timeline.module';
import { SchedulerModule } from './scheduler/scheduler.module';
import * as dotenv from 'dotenv';
dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: false,
}),
    ComplianceModule,
    EventModule,
    TimelineModule,
    SchedulerModule,
  ],
})
export class AppModule {}


