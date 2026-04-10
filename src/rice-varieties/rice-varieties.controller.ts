import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RiceVarietiesService } from './rice-varieties.service';
import { CreateRiceVarietyDto } from './dto/create-rice-variety.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('rice-varieties')
@UseGuards(JwtAuthGuard)
export class RiceVarietiesController {
  constructor(private readonly riceVarietiesService: RiceVarietiesService) {}

  @Post()
  create(@Body() createRiceVarietyDto: CreateRiceVarietyDto) {
    return this.riceVarietiesService.create(createRiceVarietyDto);
  }

  @Get()
  findAll() {
    return this.riceVarietiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.riceVarietiesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: Partial<CreateRiceVarietyDto>) {
    return this.riceVarietiesService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.riceVarietiesService.remove(id);
  }
}
