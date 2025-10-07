import { Module } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
import { ComplianceModule } from '../compliance/compliance.module';

@Module({
  imports: [ComplianceModule],
  providers: [SchedulerService],
  exports: [SchedulerService],
})
export class SchedulerModule {}
