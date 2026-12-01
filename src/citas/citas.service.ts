import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PacientesService } from '../pacientes/pacientes.service.js';

@Injectable()
export class CitasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pacientesService: PacientesService,
  ) {}

  async create(data: {
    patientId: number;
    doctorId: number;
    date: Date;
    description?: string;
  }) {
    const paciente = await this.pacientesService.findOne(data.patientId);
    if (!paciente) throw new NotFoundException('El paciente no existe');

    return this.prisma.appointment.create({ data });
  }

  findAll() {
    return this.prisma.appointment.findMany();
  }
}
