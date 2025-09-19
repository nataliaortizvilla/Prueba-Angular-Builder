import { TerceroCampos } from './tercero-campos.interface';
import { TerceroListaEstratos } from './tercero-lista-estratos.interface';
import { TerceroListaTiposDocumento } from './tercero-lista-tipos-documento.interface';
import { TerceroTiposPersona } from './tercero-tipos-persona.interface';
import { TerceroActividadesEconomicas } from './tercero-actividades-economicas.interface';
export interface TerceroParametrosRespuesta {
    campos: TerceroCampos;
    listaTiposDocumento: TerceroListaTiposDocumento[];
    listaEstratos: TerceroListaEstratos[];
    listaTipoPersona: TerceroTiposPersona[];
    listaActividadEconomica: TerceroActividadesEconomicas[];
}

