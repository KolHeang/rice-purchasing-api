import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RiceVarietiesService } from './rice-varieties.service';
import { RiceVarietiesController } from './rice-varieties.controller';
import { RiceVariety } from './entities/rice-variety.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RiceVariety])],
  controllers: [RiceVarietiesController],
  providers: [RiceVarietiesService],
  exports: [RiceVarietiesService],
})
export class RiceVarietiesModule {}
