import { Controller, Get } from '@nestjs/common';
import { FacultadesService } from './facultades.service';

@Controller('facultades')
export class FacultadesController {
    constructor(private readonly service: FacultadesService) {}

    @Get()
    obtenerTodas() {
        return this.service.obtenerTodas();
    }
}