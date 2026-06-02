import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { SolicitudesService } from './solicitudes.service';
import { CreateSolicitudDto } from './dto/create-solicitud.dto';

@Controller('solicitudes')
export class SolicitudesController {
    constructor(private readonly service: SolicitudesService) { }

    @Post()
    crear(@Body() dto: CreateSolicitudDto) {
        return this.service.crear(dto);
    }

    @Get()
    obtenerTodas() {
        return this.service.obtenerTodas();
    }

    @Get('geojson')
    obtenerGeoJSON() {
        return this.service.obtenerGeoJSON();
    }

    @Patch(':id/estado')
    actualizarEstado(
        @Param('id') id: string,
        @Body() body: { estado: string; facultad_id?: string },
    ) {
        return this.service.actualizarEstado(id, body.estado, body.facultad_id);
    }

    @Patch(':id/coordenadas')
    actualizarCoordenadas(
        @Param('id') id: string,
        @Body() body: { latitud: number; longitud: number },
    ) {
        return this.service.actualizarCoordenadas(id, body.latitud, body.longitud);
    }
}