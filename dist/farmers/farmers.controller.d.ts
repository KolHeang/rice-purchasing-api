import { FarmersService } from './farmers.service';
import { CreateFarmerDto } from './dto/create-farmer.dto';
export declare class FarmersController {
    private readonly farmersService;
    constructor(farmersService: FarmersService);
    create(createFarmerDto: CreateFarmerDto): Promise<import("./entities/farmer.entity").Farmer>;
    findAll(): Promise<import("./entities/farmer.entity").Farmer[]>;
    findOne(id: string): Promise<import("./entities/farmer.entity").Farmer>;
    update(id: string, updateFarmerDto: Partial<CreateFarmerDto>): Promise<import("./entities/farmer.entity").Farmer>;
    remove(id: string): Promise<void>;
}
