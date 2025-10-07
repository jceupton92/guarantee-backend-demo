import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Media } from './media.entity';
import { User } from '../user/user.entity';
import { Event } from '../event/event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Media, User, Event])],
  exports: [TypeOrmModule],
})
export class MediaModule {}
