import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSolicitudDto } from './dto/create-solicitud.dto';

@Injectable()
export class SolicitudesService {
    constructor(private prisma: PrismaService) { }

    async crear(dto: CreateSolicitudDto) {
        return this.prisma.solicitud.create({ data: dto });
    }

    async obtenerTodas() {
        return this.prisma.solicitud.findMany({
            orderBy: { created_at: 'desc' },
            include: { facultad: true },
        });
    }

    async obtenerGeoJSON() {
        const solicitudes = await this.prisma.solicitud.findMany({
            where: {
                latitud: { not: null },
                longitud: { not: null },
            },
            include: { facultad: true },
        });

        return {
            type: 'FeatureCollection',
            features: solicitudes.map((s) => ({
                type: 'Feature',
                geometry: {
                    type: 'Point',
                    coordinates: [s.longitud, s.latitud],
                },
                properties: {
                    id: s.id,
                    usuario_id: s.usuario_id,
                    categoria: s.categoria,
                    descripcion: s.descripcion,
                    foto_url: s.foto_url,
                    estado: s.estado,
                    idioma: s.idioma,
                    facultad: s.facultad?.nombre ?? null,
                    created_at: s.created_at,
                },
            })),
        };
    }

    async actualizarEstado(id: string, estado: string, facultad_id?: string) {
        return this.prisma.solicitud.update({
            where: { id },
            data: { estado, facultad_id },
        });
    }

    async actualizarCoordenadas(id: string, latitud: number, longitud: number) {
        return this.prisma.solicitud.update({
            where: { id },
            data: { latitud, longitud, tipo_ubicacion: 'TEXTO' },
        });
    }
}