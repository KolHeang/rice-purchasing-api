import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Purchase, PurchaseStatus } from './entities/purchase.entity';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { User } from '../users/entities/user.entity';
import { RiceVariety } from '../rice-varieties/entities/rice-variety.entity';

@Injectable()
export class PurchasesService {
  constructor(
    @InjectRepository(Purchase)
    private purchasesRepository: Repository<Purchase>,
    @InjectRepository(RiceVariety)
    private varietiesRepository: Repository<RiceVariety>,
  ) {}

  async create(createDto: CreatePurchaseDto, agent: User): Promise<Purchase> {
    const {
      grossWeight,
      tareWeight = 0,
      moistureContent,
      impurityLevel,
      unitPrice,
    } = createDto;

    // Logic for Net Weight
    const netWeight = grossWeight - tareWeight;

    // Moisture Deduction (Standard 14%)
    const MOISTURE_STANDARD = 14.0;
    let moistureDeductionWeight = 0;
    if (moistureContent > MOISTURE_STANDARD) {
      moistureDeductionWeight = ((moistureContent - MOISTURE_STANDARD) / 100) * netWeight;
    }

    // Impurity Deduction
    const impurityDeductionWeight = (impurityLevel / 100) * netWeight;

    // Final Weight
    const finalWeight = netWeight - moistureDeductionWeight - impurityDeductionWeight;

    // Total Amount
    const totalAmount = finalWeight * unitPrice;

    const purchase = this.purchasesRepository.create({
      ...createDto,
      agentId: agent.id,
      netWeight,
      moistureDeductionWeight,
      impurityDeductionWeight,
      finalWeight,
      totalAmount,
      status: PurchaseStatus.COMPLETED,
    });

    return this.purchasesRepository.save(purchase);
  }

  async findAll(): Promise<Purchase[]> {
    return this.purchasesRepository.find({
      relations: ['farmer', 'riceVariety', 'agent'],
      order: { purchaseDate: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Purchase> {
    const purchase = await this.purchasesRepository.findOne({
      where: { id },
      relations: ['farmer', 'riceVariety', 'agent'],
    });
    if (!purchase) {
      throw new NotFoundException(`Purchase with ID ${id} not found`);
    }
    return purchase;
  }

  async getReports() {
    // Basic stats
    const totalWeight = await this.purchasesRepository.sum('finalWeight');
    const totalSpent = await this.purchasesRepository.sum('totalAmount');
    const count = await this.purchasesRepository.count();
    const varietyCount = await this.varietiesRepository.count();

    return {
      totalWeightBought: totalWeight || 0,
      totalSpent: totalSpent || 0,
      transactionCount: count,
      varietyCount: varietyCount || 0,
    };
  }

  async getDailyStats() {
    return this.purchasesRepository
      .createQueryBuilder('purchase')
      .select("DATE_TRUNC('day', purchase.purchaseDate)", 'date')
      .addSelect('SUM(purchase.finalWeight)', 'totalWeight')
      .groupBy("DATE_TRUNC('day', purchase.purchaseDate)")
      .orderBy('date', 'ASC')
      .limit(30)
      .getRawMany();
  }

  async getVarietyStats() {
    return this.purchasesRepository
      .createQueryBuilder('purchase')
      .leftJoin('purchase.riceVariety', 'variety')
      .select('variety.name', 'name')
      .addSelect('SUM(purchase.finalWeight)', 'totalWeight')
      .groupBy('variety.name')
      .getRawMany();
  }

  async update(id: string, updatePurchaseDto: Partial<CreatePurchaseDto>) {
    const purchase = await this.findOne(id);
    
    // Merge updates
    Object.assign(purchase, updatePurchaseDto);

    // If weight/quality fields changed, recalculate
    const netWeight = purchase.grossWeight - (purchase.tareWeight || 0);
    const moistureDeduction = purchase.moistureContent > 14 
      ? ((purchase.moistureContent - 14) / 100) * netWeight 
      : 0;
    const impurityDeduction = (purchase.impurityLevel / 100) * netWeight;
    
    purchase.finalWeight = netWeight - moistureDeduction - impurityDeduction;
    purchase.totalAmount = purchase.finalWeight * purchase.unitPrice;

    return this.purchasesRepository.save(purchase);
  }

  async remove(id: string) {
    const purchase = await this.findOne(id);
    return this.purchasesRepository.remove(purchase);
  }
}
