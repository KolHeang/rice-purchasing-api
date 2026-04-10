import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farmer } from './entities/farmer.entity';
import { CreateFarmerDto } from './dto/create-farmer.dto';

@Injectable()
export class FarmersService {
  constructor(
    @InjectRepository(Farmer)
    private farmersRepository: Repository<Farmer>,
  ) {}

  async create(createFarmerDto: CreateFarmerDto): Promise<Farmer> {
    const farmer = this.farmersRepository.create(createFarmerDto);
    return this.farmersRepository.save(farmer);
  }

  async findAll(): Promise<Farmer[]> {
    return this.farmersRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Farmer> {
    const farmer = await this.farmersRepository.findOne({
      where: { id },
      relations: ['purchases'],
    });
    if (!farmer) {
      throw new NotFoundException(`Farmer with ID ${id} not found`);
    }
    return farmer;
  }

  async update(id: string, updateFarmerDto: Partial<CreateFarmerDto>): Promise<Farmer> {
    await this.farmersRepository.update(id, updateFarmerDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.farmersRepository.delete(id);
  }
}
