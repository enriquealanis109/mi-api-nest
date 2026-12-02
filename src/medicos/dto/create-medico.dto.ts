import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicoDto {
  @ApiProperty({ example: 'Dr. Juan Pérez' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @ApiProperty({ example: 'juan@clinica.com' })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email: string;

  @ApiProperty({ example: '844-123-4567', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 1 })
  @IsInt({ message: 'La especialidad debe ser un número' })
  specialtyId: number;

  @ApiProperty({ example: 2, required: false })
  @IsOptional()
  @IsInt()
  userId?: number;
}
