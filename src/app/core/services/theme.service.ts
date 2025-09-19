import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { CookieService } from 'ngx-cookie';
import { CryptoService } from './util/crypto.service';
@Injectable({
    providedIn: 'root'
})
export class ThemeService {

    private _client: string;
    private empresa: string;
    private theme: HTMLLinkElement = this.document.querySelector('#theme-css');
    private layout: HTMLLinkElement = this.document.querySelector('#layout-css');
    private clienteActual: string;

    public get getClienteActual() : string {
        return this.clienteActual;
    }

    constructor(
    @Inject(DOCUMENT) private document: HTMLDocument,
    private httpClient: HttpClient,
    private crypto: CryptoService,
    private cookieService: CookieService) {}

    load(){
        this.empresa = this.crypto.decrypt(this.cookieService.get('empresaNit'), false);
        return this.httpClient.get('app.config.json')
        .toPromise()
        .then(async (res: any) => {
            this._client = res.client;
            if (this.empresa !== null && this.empresa !== '' && this.empresa !== undefined) {
                this.theme.href =  `assets/theme/${this.empresa}/theme-light.css`;
                this.layout.href = `assets/layout/css/${this.empresa}/layout-light.css`;
                this.clienteActual = this.empresa;
                if (!this.fileExisting(this.theme.href) || !this.fileExisting(this.layout.href)) {
                    this.theme.href = `assets/theme/${this._client}/theme-light.css`;
                    this.layout.href = `assets/layout/css/${this._client}/layout-light.css`;
                    this.clienteActual = this._client;
                }
            } else {
                this.theme.href = `assets/theme/${this._client}/theme-light.css`;
                this.layout.href = `assets/layout/css/${this._client}/layout-light.css`;
                this.clienteActual = this._client;
            }
        })
        .catch( e => console.log('Could not load configuration, ', e));
    }

    fileExisting(folderUrl) {
        const httpRequest = new XMLHttpRequest();
        httpRequest.open('HEAD', folderUrl, false);
        httpRequest.send();
        if (httpRequest.status !== 200 ) {
            return false;
        } else {
            return true;
        }
    }


    get client(){
        return this._client;
    }
}
