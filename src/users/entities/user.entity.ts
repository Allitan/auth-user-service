import { Exclude } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../common/enums/role.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ example: 'Jane' })
  @Column({ length: 100 })
  firstName!: string;

  @ApiProperty({ example: 'Doe' })
  @Column({ length: 100 })
  lastName!: string;

  @ApiProperty({ example: 'jane.doe@example.com' })
  @Column({ length: 255, unique: true })
  email!: string;

  @Exclude()
  @Column({ select: false, length: 128 })
  password!: string;

  @ApiProperty({ enum: Role, example: Role.USER })
  @Column({ type: 'enum', enum: Role, default: Role.USER })
  role!: Role;

  @ApiProperty({ example: true })
  @Column({ default: true })
  isActive!: boolean;

  @ApiProperty({ type: String, format: 'date-time' })
  @CreateDateColumn()
  createdAt!: Date;

  @ApiProperty({ type: String, format: 'date-time' })
  @UpdateDateColumn()
  updatedAt!: Date;
}