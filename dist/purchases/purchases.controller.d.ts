import { PurchasesService } from './purchases.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
export declare class PurchasesController {
    private readonly purchasesService;
    constructor(purchasesService: PurchasesService);
    create(createPurchaseDto: CreatePurchaseDto, req: any): Promise<import("./entities/purchase.entity").Purchase>;
    findAll(): Promise<import("./entities/purchase.entity").Purchase[]>;
    getReports(): Promise<{
        totalWeightBought: number;
        totalSpent: number;
        transactionCount: number;
        varietyCount: number;
    }>;
    getDailyStats(): Promise<any[]>;
    getVarietyStats(): Promise<any[]>;
    findOne(id: string): Promise<import("./entities/purchase.entity").Purchase>;
    update(id: string, updatePurchaseDto: any): Promise<import("./entities/purchase.entity").Purchase>;
    remove(id: string): Promise<import("./entities/purchase.entity").Purchase>;
}
