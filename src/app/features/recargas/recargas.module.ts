import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { RecpaqTransaccionesService } from '@core/services/recpaq/recpaq-transacciones/recpaq-transacciones.service';
import { RecargasRoutingModule } from './recargas-routing.module';
import { RecargaPrepagoPageComponent } from './pages/recarga-prepago-page/recarga-prepago-page.component';
import { TRANSACCIONES_SERVICE } from '@core/interfaces/recpaq/transacciones/transacciones.interface';
import { LibWebSharedComponentsModule } from '@superflex/lib-web-shared-components';
import { HttpClient } from '@angular/common/http';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { DividerModule } from 'primeng/divider';
import { PruebaComponent } from './pages/prueba/prueba.component';
import { HeaderComponent } from './pages/prueba/components/header/header.component';
import { FooterComponent } from './pages/prueba/components/footer/footer.component';
import { HeroComponent } from './pages/prueba/components/hero/hero.component';
import { CustomerServiceComponent } from './pages/prueba/components/customer-service/customer-service.component';
import { NewsSectionComponent } from './pages/prueba/components/news-section/news-section.component';
import { ContactComponent } from './pages/prueba/components/contact/contact.component';


export function createTranslateLoader(http: HttpClient): TranslateHttpLoader {
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
@NgModule({
    declarations: [
        RecargaPrepagoPageComponent,
        PruebaComponent,
        HeaderComponent,
        FooterComponent,
        HeroComponent,
        CustomerServiceComponent,
        NewsSectionComponent,
        ContactComponent,
    ],
    imports: [
        CommonModule,
        RecargasRoutingModule,
        TranslateModule.forChild({
            loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
            }
        }),
				DividerModule,
        SharedModule,
        LibWebSharedComponentsModule
    ],
    providers: [
        { provide: TRANSACCIONES_SERVICE, useClass: RecpaqTransaccionesService },
    ]
})
export class RecargasModule { }

