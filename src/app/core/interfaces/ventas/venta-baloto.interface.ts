import { ApuestaBaloto } from './apuesta-baloto.interface';
import { ParametrosBaloto } from './parametros-baloto.interface';

export interface VentaBaloto{
    apuestaBaloto: ApuestaBaloto;
    parametros: ParametrosBaloto;
}
