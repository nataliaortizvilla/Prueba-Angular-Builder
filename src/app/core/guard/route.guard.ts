import { environment } from './../../../environments/environment';
import { CookieService } from "ngx-cookie";
import { Injectable } from "@angular/core";
import { CanActivate, Router } from "@angular/router";

import { AuthService } from "../services/auth.service";

@Injectable({
    providedIn: "root",
})
export class RouteGuard implements CanActivate {
    returnUrl: any;
    constructor(
        private readonly authService: AuthService,
        private readonly cookieService: CookieService
    ) { }

    async canActivate(): Promise<boolean> {
        if (environment.incubaRest === "N") {
            try {
                const res = await this.authService.isAuthenticated().toPromise();
                if (res) {
                    if (this.authService.isAboutToExpire()) {
                        this.authService.tokenRenewal();
                    }
                    return true;
                }
                this.authService.logOff();
                return false;
            } catch (error) {
                console.log("ERROR", error);
                return false;
            }
        } else {
            const TOKEN = this.cookieService.get("token");

            if (TOKEN) {
                const TOKENVALIDO = this.authService.validarSession(TOKEN);

                if (TOKENVALIDO) {
                    return true;
                } else {
                    this.redireccion();
                    return false;
                }
            } else {
                this.redireccion();
                return false;
            }
        }
    }

    redireccion(): void {
        window.open(environment.sfPosWebBase + "/login", "_self");
    }
}
