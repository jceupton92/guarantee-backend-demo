import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComplianceService } from './compliance.service';
import { Compliance } from './compliance.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Compliance])],
  providers: [ComplianceService],
  exports: [ComplianceService],
})
export class ComplianceModule {}
