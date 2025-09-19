import { Component, OnInit } from '@angular/core';
import { ThemeService } from '@core/services/theme.service';
import { environment } from 'src/environments/environment';
import { AppMainComponent } from './app.main.component';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html',
})
export class AppMenuComponent implements OnInit {

    model: any[];
    environment = environment;

    logoDisable: string;
    logoActive: string;

    constructor(public appMain: AppMainComponent, theme: ThemeService) {
        this.logoDisable = `logo/${theme.getClienteActual}/logo-short.png`;
        this.logoActive = `logo/${theme.getClienteActual}/logo-light.png`;
    }

    ngOnInit() {

    }

}
