import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePacienteDto {
  @ApiProperty({ example: 'Enrique Alanis' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @ApiProperty({ example: 'enrique@gmail.com' })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email: string;

  @ApiProperty({ example: '1990-01-01' })
  @IsDateString({}, { message: 'La fecha debe ser una fecha válida' })
  birthDate: string;

  @ApiProperty({ example: '844-123-4567', required: false })
  @IsOptional()
  @IsString()
  phone?: string;
}
