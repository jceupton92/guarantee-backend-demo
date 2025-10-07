import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimelineStep } from './timeline-step.entity';
import { Event } from '../event/event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TimelineStep, Event])],
  exports: [TypeOrmModule],
})
export class TimelineModule {}
