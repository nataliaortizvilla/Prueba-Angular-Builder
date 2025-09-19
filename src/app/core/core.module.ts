import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { LoaderComponent } from './components/loader/loader.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { LISTA_SERVICIOS_SERVICE } from './interfaces/example/listaServicios';
import { ListaMenuServiciosService } from './services/example/listaServicios.service';
import { IMPRESION_SERVICE } from './interfaces/impresion/impresion.interface';
import { ImpresionWebSocketService } from './services/impresion/impresion.service';
import { ACCESO_NATIVO } from './interfaces/acceso-nativo/acceso-nativo.interface';

import { LibWebSharedComponentsModule } from '@superflex/lib-web-shared-components';

export function createTranslateLoader(http: HttpClient): TranslateHttpLoader{
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
    declarations: [
        UserProfileComponent,
        LoaderComponent,
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([]),
        TranslateModule.forChild({
            loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
            }
        }),
        SharedModule,
        LibWebSharedComponentsModule
    ],
    exports: [
        LoaderComponent,
    ],
    providers: [
        DatePipe,
        { provide: LISTA_SERVICIOS_SERVICE, useClass: ListaMenuServiciosService },
        { provide: IMPRESION_SERVICE, useClass: ImpresionWebSocketService },
        { provide: ACCESO_NATIVO, useClass: ImpresionWebSocketService },

    ]
})
export class CoreModule { }
