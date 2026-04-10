import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreateRiceVarietyDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  basePrice?: number;
}
