import { Purchase } from '../../purchases/entities/purchase.entity';
export declare class RiceVariety {
    id: string;
    name: string;
    description: string;
    basePrice: number;
    purchases: Purchase[];
    createdAt: Date;
    updatedAt: Date;
}
