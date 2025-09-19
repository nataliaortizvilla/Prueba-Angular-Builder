import { ListaSorteo } from './lista-sorteos.interface';

export interface RespuestaBaloto {
    cantidadNumeros: number;
    cantidadNumerosDigitos: number;
    cantidadSorteos: number;
    generaNumeroAutomaticoSetapos: boolean;
    id: number;
    iva: number;
    listaSorteo: ListaSorteo[];
    maximoPanel: number;
    minimoPanel: number;
    numeroMaximoBaloto: number;
    numeroMaximoSuperBalota: number;
    numeroMinimoBaloto: number;
    numeroMinimoSuperBalota: number;
    ordenPanelesAscendente: boolean;
    parametroMaximoTransaccionesCarro: number;
    permiteApuestaAutomatica: boolean;
    serieColillaActual: string;
    sorteosPermitidos: number;
    todosPanelesAutomaticos: boolean;
    valorApuestaBaloto: number;
    valorApuestaRevancha: number;
}

