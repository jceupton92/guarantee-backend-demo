import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Event } from '../event/event.entity';
import { Compliance } from '../compliance/compliance.entity';

@Entity()
export class TimelineStep {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Event, event => event.timelineSteps, { nullable: false })
  event: Event;

  @OneToMany(() => Compliance, compliance => compliance.step)
  compliances: Compliance[];
}
