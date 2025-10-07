import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../user/user.entity';
import { Event } from '../event/event.entity';
import { TimelineStep } from '../timeline/timeline-step.entity';

export enum ComplianceStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Entity()
export class Compliance {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  description!: string;

  @Column({
    type: 'enum',
    enum: ComplianceStatus,
    default: ComplianceStatus.PENDING,
  })
  status!: ComplianceStatus;

  @ManyToOne(() => User, (user) => user.compliances, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Event, (event) => event.compliances, { onDelete: 'CASCADE' })
  event!: Event;

  @ManyToOne(() => TimelineStep, (step) => step.compliances, { onDelete: 'CASCADE' })
  step!: TimelineStep;
}



