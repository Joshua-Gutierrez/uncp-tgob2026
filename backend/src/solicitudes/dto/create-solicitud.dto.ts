import { IsString, IsOptional, IsNumber, IsIn } from 'class-validator';

export class CreateSolicitudDto {
    @IsString()
    usuario_id: string;

    @IsString()
    categoria: string;

    @IsOptional()
    @IsString()
    descripcion?: string;

    @IsOptional()
    @IsString()
    foto_url?: string;

    @IsOptional()
    @IsNumber()
    latitud?: number;

    @IsOptional()
    @IsNumber()
    longitud?: number;

    @IsOptional()
    @IsIn(['GPS', 'TEXTO'])
    tipo_ubicacion?: string;

    @IsOptional()
    @IsString()
    ubicacion_texto?: string;

    @IsOptional()
    @IsIn(['es', 'qu'])
    idioma?: string;
}