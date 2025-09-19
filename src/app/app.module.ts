import { APP_INITIALIZER, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { CarouselModule } from 'primeng/carousel';
import { PanelMenuModule } from 'primeng/panelmenu';
import { AppComponent } from './app.component';
import { AppMainComponent } from './app.main.component';
import { AppMenuComponent } from './app.menu.component';
import { AppTopBarComponent } from './app.topbar.component';
import { AppFooterComponent } from './app.footer.component';
import { MenuService } from './app.menu.service';
import { ThemeService } from './core/services/theme.service';
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';
import { LoaderInterceptorService } from './core/interceptors/loader-interceptor';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DatePipe } from '@angular/common';
import { CookieModule } from 'ngx-cookie';
import { LibWebLayoutTemplatesModule } from '@superflex/lib-web-layout-templates';
import { LibWebCarroCompraModule } from '@superflex/lib-web-carro-compra';
import { RecargasModule } from './features/recargas/recargas.module';

export function createTranslateLoader(http: HttpClient): TranslateHttpLoader {
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

export function initializerFn(themeService: ThemeService): any {
    return () => {
        return themeService.load();
    };
}

@NgModule({
    declarations: [
        AppComponent,
        AppMainComponent,
        AppMenuComponent,
        AppTopBarComponent,
        AppFooterComponent,
    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        RecargasModule,
        FormsModule,
        AppRoutingModule,
        HttpClientModule,
        CarouselModule,
        PanelMenuModule,
        SharedModule,
        CookieModule.forRoot(),
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
            }
        }),
        CoreModule,
        LibWebLayoutTemplatesModule,
        LibWebCarroCompraModule
    ],
    providers: [
        MenuService,
        AppMainComponent,
        DatePipe,
        MessageService,
        ConfirmationService,
        {
            provide: APP_INITIALIZER,
            multi: true,
            deps: [ThemeService],
            useFactory: initializerFn
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: LoaderInterceptorService,
            multi: true
        }
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
}
