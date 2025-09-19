import { Injectable } from '@angular/core';

import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoaderService } from '../services/loader.service';

import { AuthService } from '@core/services/auth.service';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root',
})
export class LoaderInterceptorService implements HttpInterceptor {
    count = 0;

    constructor(public loaderService: LoaderService, private authService: AuthService) { }
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        if (environment.incubaRest === 'N' && !req.url.includes('renovarToken') &&
            this.authService.isLoggedIn() && this.authService.isAboutToExpire()) {
            this.authService.tokenRenewal()
        }

        this.count++;
        if (this.count > 0) {
            this.loaderService.show();
        }

        return next.handle(req).pipe(
            finalize(() => {
                this.count--;
                if (this.count === 0) {
                    this.loaderService.hide();
                }
            })
        );
    }
}
