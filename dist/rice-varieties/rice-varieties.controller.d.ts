import { RiceVarietiesService } from './rice-varieties.service';
import { CreateRiceVarietyDto } from './dto/create-rice-variety.dto';
export declare class RiceVarietiesController {
    private readonly riceVarietiesService;
    constructor(riceVarietiesService: RiceVarietiesService);
    create(createRiceVarietyDto: CreateRiceVarietyDto): Promise<import("./entities/rice-variety.entity").RiceVariety>;
    findAll(): Promise<import("./entities/rice-variety.entity").RiceVariety[]>;
    findOne(id: string): Promise<import("./entities/rice-variety.entity").RiceVariety>;
    update(id: string, updateDto: Partial<CreateRiceVarietyDto>): Promise<import("./entities/rice-variety.entity").RiceVariety>;
    remove(id: string): Promise<void>;
}
