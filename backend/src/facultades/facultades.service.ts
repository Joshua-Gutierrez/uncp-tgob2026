import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FacultadesService {
    constructor(private prisma: PrismaService) {}

    obtenerTodas() {
        return this.prisma.facultad.findMany();
    }
}