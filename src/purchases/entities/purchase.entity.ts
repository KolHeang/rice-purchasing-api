import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Farmer } from '../../farmers/entities/farmer.entity';
import { RiceVariety } from '../../rice-varieties/entities/rice-variety.entity';
import { User } from '../../users/entities/user.entity';

export enum PurchaseStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('purchases')
export class Purchase {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Farmer, (farmer) => farmer.purchases)
  @JoinColumn({ name: 'farmerId' })
  farmer: Farmer;

  @Column()
  farmerId: string;

  @ManyToOne(() => RiceVariety, (variety) => variety.purchases)
  @JoinColumn({ name: 'riceVarietyId' })
  riceVariety: RiceVariety;

  @Column()
  riceVarietyId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'agentId' })
  agent: User;

  @Column()
  agentId: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  grossWeight: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  tareWeight: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  netWeight: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  moistureContent: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  impurityLevel: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  moistureDeductionWeight: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  impurityDeductionWeight: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  finalWeight: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  totalAmount: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  purchaseDate: Date;

  @Column({
    type: 'enum',
    enum: PurchaseStatus,
    default: PurchaseStatus.COMPLETED,
  })
  status: PurchaseStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
