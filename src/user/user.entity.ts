import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Media } from '../media/media.entity';
import { Compliance } from '../compliance/compliance.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Media, media => media.user)
  media: Media[];

  @OneToMany(() => Compliance, compliance => compliance.user)
  compliances: Compliance[];
}
