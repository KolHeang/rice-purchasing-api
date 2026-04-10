import { Repository } from 'typeorm';
import { Purchase } from './entities/purchase.entity';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { User } from '../users/entities/user.entity';
import { RiceVariety } from '../rice-varieties/entities/rice-variety.entity';
export declare class PurchasesService {
    private purchasesRepository;
    private varietiesRepository;
    constructor(purchasesRepository: Repository<Purchase>, varietiesRepository: Repository<RiceVariety>);
    create(createDto: CreatePurchaseDto, agent: User): Promise<Purchase>;
    findAll(): Promise<Purchase[]>;
    findOne(id: string): Promise<Purchase>;
    getReports(): Promise<{
        totalWeightBought: number;
        totalSpent: number;
        transactionCount: number;
        varietyCount: number;
    }>;
    getDailyStats(): Promise<any[]>;
    getVarietyStats(): Promise<any[]>;
    update(id: string, updatePurchaseDto: Partial<CreatePurchaseDto>): Promise<Purchase>;
    remove(id: string): Promise<Purchase>;
}
