import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class MessageService {
    mensajes: any;

    constructor() {
        // Se obtienen los mensajes cargados en la sesion
        this.mensajes = JSON.parse(localStorage.getItem('mensajeServicio'));
    }

    /**
     * Método para obtener un mensaje segun el codigo
     * @param  codigo indice
     * @return string
     */
    getMensaje(codigo): string {
        let info = '';
        this.mensajes.forEach(mensaje => {
            if (mensaje.codigo === codigo) {
                info = mensaje.mensaje;
            }
        });
        return info;
    }

}
