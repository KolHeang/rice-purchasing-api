import { Purchase } from '../../purchases/entities/purchase.entity';
export declare class Farmer {
    id: string;
    name: string;
    phone: string;
    address: string;
    purchases: Purchase[];
    createdAt: Date;
    updatedAt: Date;
}
