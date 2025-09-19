export let Config;
export let ws: WebSocket;
export let peticion;
export let txtPeticion;
export let nombreServicio;
export let identificadorTipoArchivo;
export let solicitudVersion;
export let respSocket;
let isVerificacionClienteCRM = false;

export function setConfig(configuracion): void {
    Config = configuracion;
}

// Funcion para conectar con el webSocket y cargar las diferentes funciones
export function connectWebSocket(): void {
    respSocket = undefined;
    try {
        console.log("try => ", Config);
        ws = new WebSocket(Config);

        ws.binaryType = 'arraybuffer';

        // Cuando Abre la conexion
        ws.onopen = () => {
            ws.send('Conectado cliente web');
            console.log(`Conectado - ${ws.readyState}`);
            localStorage.setItem('webSocket', 'CONECT_WEBSOCKET_OK');
        };

        // Cuando se cierra la conexion
        ws.onclose = evt => {
            localStorage.setItem('webSocket', 'CONECT_ERROR_WEBSOCKET');
            console.error(`CDesconectado - ${evt.reason}`);
        };

        // Cuando hay un error con el webSocket
        ws.onerror = () => {
            if (!solicitudVersion) {
                localStorage.setItem('webSocket', 'CONECT_ERROR_WEBSOCKET');
            } else {
                localStorage.setItem('webSocket', 'CONECT_ERROR_WEBSOCKET');
            }
        };

        // Cuando recibe una respuesta del webSocket
        ws.onmessage = function(evt): void {
            leeMessage(evt.data);

            const data = evt.data.replace(/[<>]/g, '');
            const campos = data.split('|');

            leeMessage(data);
            const codEstado = campos[0];
            const lectura = campos[1];

            if (codEstado === '1') {
                if (lectura === 'TIME_OUT_CAPTURA_COD_BARRAS') {
                    localStorage.setItem('webSocket', 'No fue posible leer el codigo de barras, intente nuevamente la lectura');
                    console.error('No fue posible leer el codigo de barras, intente nuevamente la lectura');
                } else if (lectura === 'TIMEOUT_CAPTURANDO_CEDULA') {
                    localStorage.setItem('webSocket', 'No fue posible leer el codigo de barras de la identificacion, intente nuevamente la lectura.');
                    console.error('No fue posible leer el codigo de barras de la identificacion, intente nuevamente la lectura.');
                } else {
                    localStorage.setItem('webSocket', lectura);
                    console.error(lectura);
                }
                return;
            } else {
                localStorage.setItem('webSocket', 'CONECT_WEBSOCKET_OK');
            }

            if (nombreServicio === 'OBTENER_DATOS_MAQUINA_SUPERFLEX') {
                localStorage.removeItem('datosMaquina');
                localStorage.setItem('datosMaquina', lectura);
            } else if (nombreServicio === 'CAPTURE_CODIGO_BARRAS_1D') {
                (document.getElementById('codBarras') as HTMLInputElement).value = lectura;
            } else if (nombreServicio === 'RETORNE_INFO_CC') {
                ((
                    document.getElementById(isVerificacionClienteCRM ? 'idCliente' : 'cedula')
                ) as HTMLInputElement).value = `FIVE;${lectura}`;
            } else if (nombreServicio === 'OBTENER_VERSION') {
                document.getElementById(
                    'formulario:botonCapturaDatosCodBarrasFive'
                ).style.visibility = 'visible';
                document.getElementById(
                    'formulario:botonCapturaDatosIdentificacionFive'
                ).style.visibility = 'visible';
            }
        };
    } catch (e) {
        console.error('ERROR CONECTANDO CON EL WEBSOCKET', e);
        localStorage.setItem('webSocket', 'CONECT_ERROR_WEBSOCKET');
    }
}

/**
 * Valida el estado de la conexion y si es el caso la vuelve a conectar.
 * Si readyState es 3 significa Concexion cerrada
 */
export function actionConectar(): void {
    if (ws === undefined || ws.readyState === 3) {
        connectWebSocket();
    }
}
/**
 * llama la funcion action conectar y valida que este conectado y manda la
 * peticion al webSocket
 */
export function sendPeticion(servicio, parametros, pSolicitudVersion?): void {
    actionConectar();
    solicitudVersion = pSolicitudVersion !== undefined;

    // se guarda el nombre del servicio y se crea la peticion
    nombreServicio = servicio;
    // let trama = '<' + servicio + '>' + (parametros != null ? '<' + parametros + '>' : '');
    let trama = '';
    if (servicio === 'IMPRESION') {
        trama = JSON.stringify({
            strPeticion: 'IMPRIMIR_APPLET',
            textoImprime: parametros
        });
    } else {
        trama = `<${servicio}>${parametros !== null ? `<${parametros}>` : ''}`;
    }

    // Conexion conectandose
    if (ws.readyState === 0) {
        /**
         * Si se esta conectado al webSocket, se espera un rango de tiempo,
         *  para que conecte y se manda la peticion.
         */
        setTimeout(() => {
            if (ws.readyState === 1) {
                ws.send(trama);
            }
        }, 300);
    } else {
        ws.send(trama);
    }
}

export function iniciarConexion(): boolean {
    actionConectar();
    solicitudVersion = true;
    // Conexion conectandose
    if (ws.readyState === 0) {
        /**
         * Si se esta conectado al webSocket, se espera un rango de tiempo
         *  para que conecte y se manda la peticion
         */
        setTimeout(() => {
            if (ws.readyState === 1) {
                return true;
            }
            return false;
        }, 1000);
    } else {
        return true;
    }
    return false;
}

export function actionClose(): void {
    ws.close();
}

export function actionCapturaFoto(
    pNombreArchivo,
    pIdTipoArchivo,
    pRutaImagenes,
    pExtension
): void {
    identificadorTipoArchivo = pIdTipoArchivo;
    const trama = `${pNombreArchivo}|${pRutaImagenes}|${pExtension}|640*480|false|false|false|false|{JPG;PNG;TIF}|{176*144;320*240;640*480}|S`;
    sendPeticion('CAPTURAR_IMAGEN', trama);
}

export function actionCapturaDatos(option: boolean = false): void {
    isVerificacionClienteCRM = option;
    respSocket = undefined;
    (document.getElementById(option ? 'idCliente' : 'cedula') as HTMLInputElement).value = '';
    sendPeticion('RETORNE_INFO_CC', ';|N');
}

export function actionCapturaDatosPagoPremio(pNombreManagedBeanEnviaPetcion): void {
    sendPeticion('RETORNE_INFO_CC', ';', true);
}

export function actionValidaHuella(): void {
    sendPeticion('VERIFIQUE_ISO_CC', 'ALTA');
}

export function actionCentral(pCalidad, pIsoHuella): void {
    sendPeticion('VERIFIQUE_ISO_HUELLA', pCalidad + '|' + pIsoHuella);
}

export function actionEnrola(pCalidadImagen, pRutaImagenes, pNombreArchivo): void {
    const trama = `${pCalidadImagen}|3|${pRutaImagenes}|${pNombreArchivo}|S`;
    sendPeticion('ENROLE_WSQ_ISO', trama);
}

export function actionEnrolaCRM(): void {
    const calidad = 'BAJA';
    const numeroCopias = 1;
    const rutaArchivoWsq = '/home/usuario/bnetRecaudosWSQ/';
    const nombreArchivo = new Date().getTime();
    const eliminaImagen = 'S';
    const timeOut = 12000;
    const trama = `${calidad}|${numeroCopias}|${rutaArchivoWsq}|${nombreArchivo}|${eliminaImagen}|${timeOut}`;
    sendPeticion('ENROLE_WSQ_ISO_CRM', trama);
}

export function actionRetorneIso(): void {
    sendPeticion('RETORNE_ISO', 'Alto|Medio|Bajo');
}

export function actionCapturarCodigoBarra1D(): void {
    respSocket = undefined;
    (document.getElementById('codBarras') as HTMLInputElement).value = '';
    sendPeticion('CAPTURE_CODIGO_BARRAS_1D', 'N');
}

export function actionVersion(): void {
    sendPeticion('OBTENER_VERSION', ';', true);
}

export function validarConexionWebSocketMS(paginaVisible): void {
    if (paginaVisible === 'display:block') {
        iniciarConexion();
    }
}

export function veryfyWebsocket(): boolean {
    if (localStorage.getItem('webSocket')) {
        const msn = localStorage.getItem('webSocket');
        if (msn !== 'CONECT_WEBSOCKET_OK') {
            return false;
        } else {
            return true;
        }
    } else {
        return false;
    }
}

/**
 * Envia la peticion al weboscket para obenter las MAC's DEL EQUIPO
 */
export function actionCapturarMac(): void {
    sendPeticion('OBTENER_DATOS_MAQUINA_SUPERFLEX', 'N');
}

export function actionConsultarHuella(consulta?: boolean): string {
    const variableLocal: any = sendPeticion('OBTENER_HUELLA', consulta);
    return 'mi huella';
}

function leeMessage(msg): void {
    respSocket = msg;
}
