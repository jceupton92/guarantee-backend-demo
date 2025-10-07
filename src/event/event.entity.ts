import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Compliance } from '../compliance/compliance.entity';
import { TimelineStep } from '../timeline/timeline-step.entity';
import { Media } from '../guarantee/media.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @OneToMany(() => Compliance, (compliance) => compliance.event)
  compliances!: Compliance[];

  @OneToMany(() => TimelineStep, (step) => step.event)
  timelineSteps!: TimelineStep[];

  @OneToMany(() => Media, (media: Media) => media.event)
  media!: Media[];
}
