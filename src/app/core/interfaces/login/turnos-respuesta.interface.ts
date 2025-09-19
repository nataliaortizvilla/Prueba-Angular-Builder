export interface TurnosRespuesta{
    'listaTurnos': Turno[]|null;
    'mensaje': string|null;
}

export interface Turno{
    'horario': string;
    'turnoDiaId': string;
    'puntoId': string;
}
