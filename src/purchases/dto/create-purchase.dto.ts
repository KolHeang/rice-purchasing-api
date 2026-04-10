import { IsString, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';

export class CreatePurchaseDto {
  @IsString()
  @IsNotEmpty()
  farmerId: string;

  @IsString()
  @IsNotEmpty()
  riceVarietyId: string;

  @IsNumber()
  @Min(0)
  grossWeight: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  tareWeight?: number;

  @IsNumber()
  @Min(0)
  moistureContent: number;

  @IsNumber()
  @Min(0)
  impurityLevel: number;

  @IsNumber()
  @Min(0)
  unitPrice: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
