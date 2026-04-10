import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RiceVariety } from './entities/rice-variety.entity';
import { CreateRiceVarietyDto } from './dto/create-rice-variety.dto';

@Injectable()
export class RiceVarietiesService {
  constructor(
    @InjectRepository(RiceVariety)
    private riceVarietiesRepository: Repository<RiceVariety>,
  ) {}

  async create(createDto: CreateRiceVarietyDto): Promise<RiceVariety> {
    const record = this.riceVarietiesRepository.create(createDto);
    return this.riceVarietiesRepository.save(record);
  }

  async findAll(): Promise<RiceVariety[]> {
    return this.riceVarietiesRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<RiceVariety> {
    const record = await this.riceVarietiesRepository.findOne({ where: { id } });
    if (!record) {
      throw new NotFoundException(`Rice Variety with ID ${id} not found`);
    }
    return record;
  }

  async update(id: string, updateDto: Partial<CreateRiceVarietyDto>): Promise<RiceVariety> {
    await this.riceVarietiesRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.riceVarietiesRepository.delete(id);
  }
}
