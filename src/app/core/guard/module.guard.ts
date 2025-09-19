import { environment } from "src/environments/environment";
import { Injectable } from "@angular/core";
import { CanLoad, Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

@Injectable({
    providedIn: "root",
})
export class ModuleGuard implements CanLoad {
    returnUrl: any;
    constructor(
        private readonly authService: AuthService,
        private readonly router: Router
    ) {
        const search = document.location.search.replace("?", "");
        this.returnUrl = "path=" + document.location.pathname + "&" + search;
    }

    async canLoad(): Promise<boolean> {
        if (environment.incubaRest === "N") {
            try {
                const res = await this.authService.isAuthenticated().toPromise();
                if (!res) {
                    if (this.authService.isLoggedIn()) {
                        this.authService.logOff(this.returnUrl);
                    }
                    return false;
                }
                return true;
            } catch (error) {
                console.log("error: ", error);
                return false;
            }
        } else {
            return false;
        }
    }
}
