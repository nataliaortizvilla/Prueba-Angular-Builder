// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    appVersion: require('../../package.json').version + ' - dev',
    production: false,
    rowsPerPage: 10,
    applicationTimeout: 300000,
    incubaRest: 'S',
    trayIcon: 'N',
    noValidaWebsocket: 'S',

    //WebSocket MultiServicio
    ipPortWebsocket: 'ws://127.0.0.1:1987/',

    //trayicon url
    trayIconUrl:'http://127.0.0.1:9494',

    //Api obtener empresa temp
    apiEmpresa: 'http://localhost:8080/api/v1/empresas/',

    /*Apis MS SuperFlex
    apiCore: '/mt-api/api-ms-core/',
    apiUsuario: '/mt-api/api-ms-usuario/',
    apiProducts: '/mt-api/api-ms-products/',*/
    //apiCommonSession: '/mt-api/api-ms-common-session/',
    apiCommonSession: 'http://localhost:9535/',

    //Apis por IncubaRest
    apiJWTIncubaRest: 'https://10.185.17.50:28185/incuba-rest/',
    apiCore: 'https://10.185.17.50:28185/incuba-rest/api/',
    apiUsuario: 'https://10.185.17.50:28185/incuba-rest/api/',
    apiProducts: 'https://10.185.17.50:28185/incuba-rest/api/',
    apiPropiedades: 'https://10.185.17.50:28185/incuba-rest/api/v1/',
    apiRifasTombolas: 'https://10.185.17.50:28185/incuba-rest/',
    apiPapeleria: 'https://10.185.17.50:28185/incuba-rest/api/v1/',
		apiTerceros: 'https://10.185.17.50:28185/incuba-rest/api/v1/',


    // routes to other modules
    sfPosWebBase: 'http://localhost:4201',
    webHome: 'http://localhost:4202',
    comunAdmin: 'http://localhost:4204',
    ventaPos: 'http://localhost:4200',
    carroCompras: 'http://localhost:4203',
    apuestas: 'http://localhost:4205',
    seguros: 'http://localhost:4207',

    multilenguajes: ['es', 'en', 'pt'],

    idiomas: [
        { value: 'es', name: 'SPA' },
        { value: 'en', name: 'ENG' },
        { value: 'pt', name: 'POR' }
    ],

    secretKeyCrypt: 'Cod3velop'

};
