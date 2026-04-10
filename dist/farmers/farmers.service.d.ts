import { Repository } from 'typeorm';
import { Farmer } from './entities/farmer.entity';
import { CreateFarmerDto } from './dto/create-farmer.dto';
export declare class FarmersService {
    private farmersRepository;
    constructor(farmersRepository: Repository<Farmer>);
    create(createFarmerDto: CreateFarmerDto): Promise<Farmer>;
    findAll(): Promise<Farmer[]>;
    findOne(id: string): Promise<Farmer>;
    update(id: string, updateFarmerDto: Partial<CreateFarmerDto>): Promise<Farmer>;
    remove(id: string): Promise<void>;
}
