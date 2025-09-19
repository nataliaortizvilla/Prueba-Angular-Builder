import { Component } from '@angular/core';
import { AppMainComponent } from './app.main.component';
import { environment } from 'src/environments/environment';
import { UserProfileService } from '@core/services/user-profile.service';
import { AlertService } from '@core/services/util/alert.service';
import { TurnosService } from 'src/app/core/services/turnos.service';
import { AuthService } from '@core/services/auth.service';
import { LibWebCarroCompraService } from '@superflex/lib-web-carro-compra';
import { ThemeService } from '@core/services/theme.service';
import { Idiomas } from '@core/interfaces/idiomas/idiomas.interface';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent {

    environment = environment;
    logoActive: string;
    idiomas: Idiomas[];
    idiomaSeleccionado: Idiomas;

    constructor(public appMain: AppMainComponent,
                public userProfileService: UserProfileService,
                public alertService: AlertService,
                public turnosService: TurnosService,
                public authService: AuthService,
                public carroService: LibWebCarroCompraService,
                public theme: ThemeService) {
                    this.logoActive = `logo/${theme.getClienteActual}/logo-light.png`;
                    this.idiomas = environment.idiomas;
    }

    ngOnInit(): void { }

}
