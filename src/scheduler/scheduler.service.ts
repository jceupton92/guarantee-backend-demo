import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ComplianceService } from '../compliance/compliance.service';
import { Compliance } from '../compliance/compliance.entity';

@Injectable()
export class SchedulerService {
  constructor(private readonly complianceService: ComplianceService) {}

  @Cron(CronExpression.EVERY_HOUR)
  async handlePendingCompliances() {
    const pendingCompliances: Compliance[] = await this.complianceService.findAll();

    for (const compliance of pendingCompliances) {
      if (compliance.status === 'pending') {
        await this.complianceService.flagComplianceWithLLM(
          compliance.id,
          compliance.description || '',
        );
      }
    }
  }
}
