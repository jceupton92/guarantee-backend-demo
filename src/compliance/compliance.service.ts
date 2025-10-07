import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Compliance, ComplianceStatus } from './compliance.entity';

@Injectable()
export class ComplianceService {
  constructor(
    @InjectRepository(Compliance)
    private readonly complianceRepo: Repository<Compliance>,
  ) {}

  async findAll(): Promise<Compliance[]> {
    return this.complianceRepo.find({ relations: ['event', 'step'] });
  }

  async updateStatus(id: number, status: ComplianceStatus) {
    const compliance = await this.complianceRepo.findOneBy({ id });
    if (!compliance) return null;
    compliance.status = status;
    return this.complianceRepo.save(compliance);
  }

  async flagComplianceWithLLM(id: number, description: string) {
    // your LLM processing here
    console.log(`Processing Compliance ${id}: ${description}`);
    return true;
  }
}
