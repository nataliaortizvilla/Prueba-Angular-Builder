export interface Campo {
    campoId: number|string;
    nombreCampo: string;
    visible: boolean;
    obligatorio: boolean;
    editable?: boolean;
    tipo?: string;
}
