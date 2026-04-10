import { Farmer } from '../../farmers/entities/farmer.entity';
import { RiceVariety } from '../../rice-varieties/entities/rice-variety.entity';
import { User } from '../../users/entities/user.entity';
export declare enum PurchaseStatus {
    PENDING = "pending",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class Purchase {
    id: string;
    farmer: Farmer;
    farmerId: string;
    riceVariety: RiceVariety;
    riceVarietyId: string;
    agent: User;
    agentId: string;
    grossWeight: number;
    tareWeight: number;
    netWeight: number;
    moistureContent: number;
    impurityLevel: number;
    moistureDeductionWeight: number;
    impurityDeductionWeight: number;
    finalWeight: number;
    unitPrice: number;
    totalAmount: number;
    purchaseDate: Date;
    status: PurchaseStatus;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
