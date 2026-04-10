import { Repository } from 'typeorm';
import { RiceVariety } from './entities/rice-variety.entity';
import { CreateRiceVarietyDto } from './dto/create-rice-variety.dto';
export declare class RiceVarietiesService {
    private riceVarietiesRepository;
    constructor(riceVarietiesRepository: Repository<RiceVariety>);
    create(createDto: CreateRiceVarietyDto): Promise<RiceVariety>;
    findAll(): Promise<RiceVariety[]>;
    findOne(id: string): Promise<RiceVariety>;
    update(id: string, updateDto: Partial<CreateRiceVarietyDto>): Promise<RiceVariety>;
    remove(id: string): Promise<void>;
}
