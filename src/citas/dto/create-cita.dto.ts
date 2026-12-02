import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCitaDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  patientId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  doctorId: number;

  @ApiProperty({ example: '2026-12-05T10:00:00.000Z' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 'Consulta general', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
