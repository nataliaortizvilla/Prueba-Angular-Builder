import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie';

@Injectable({
    providedIn: 'root'
})
export class UtilsService {

    constructor(private cookieService: CookieService) {
    }

    obtenerJwt(): string {
        const lengthToken: number = parseInt(this.cookieService.get("lengthToken"));
		let jwt = "";

		for (let index = 0; index < lengthToken; index++) {
			if (index > 0) {
				jwt += this.cookieService.get("token" + (index + 1));
			} else {
				jwt += this.cookieService.get("token");
			}
		}
		//console.log(jwt);
        return jwt;
    }
    
}
