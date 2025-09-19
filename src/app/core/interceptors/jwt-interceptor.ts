import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse, } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { MessageService } from 'primeng/api';
import { AuthService } from '@core/services/auth.service';
@Injectable()
export class JwtInterceptor implements HttpInterceptor {
    returnUrl: any;

    constructor(
        private messageService: MessageService,
        private authService: AuthService
    ) {
        const search = document.location.search.replace('?', '');
        this.returnUrl = 'path=' + document.location.pathname + '&' + search;
    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if (
            !request.url.includes('renovarToken') &&
            !request.url.includes('validarToken') &&
            this.authService.isLoggedIn() &&
            this.authService.isAboutToExpire()
        ) {
            this.authService.isAuthenticated().subscribe((res) => {
                if (res) { this.authService.tokenRenewal(); }
            });
        }

        const tokenJWT = this.authService.getToken();

        if (tokenJWT) {
            request = request.clone({
                setHeaders: {
                    Authorization: `Bearer ${tokenJWT}`,
                },
            });
        }

        console.log('request', request);

        return next.handle(request).pipe(
            tap(
                (event: HttpEvent<any>) => {
                    if (event instanceof HttpResponse && event.status === 200) {
                        console.log('status', event.status);
                    }
                },
                (error: HttpEvent<any>) => {
                    if (error instanceof HttpErrorResponse && error.status === 401) {
                        this.messageService.clear();
                        if (
                            request.url.includes('renovarToken') &&
                            request.url.includes('validarToken')
                        ) {
                            this.messageService.add({
                                life: 6000,
                                severity: 'warn',
                                summary: `ERROR 401' - ${error.statusText}`,
                                detail: error.error.desc,
                            });
                        }
                        this.authService.logOff(this.returnUrl);
                    }

                    if (error instanceof HttpErrorResponse && error.status === 403) {
                        this.messageService.clear();
                        this.messageService.add({
                            life: 6000,
                            severity: 'warn',
                            summary: `ERROR 403 - ${error.statusText}`,
                            detail: error.error.desc,
                        });
                    }

                    if (error instanceof HttpErrorResponse && error.status === 406) {
                        this.messageService.clear();
                        if (
                            request.url.includes('renovarToken') &&
                            request.url.includes('validarToken')
                        ) {
                            this.messageService.add({
                                life: 6000,
                                severity: 'warn',
                                summary: `ERROR 406 - ${error.statusText}`,
                                detail: `BLOCKED BY WAF`,
                            });
                        }
                    }

                    if (error instanceof HttpErrorResponse && error.status === 500) {
                        this.messageService.clear();
                        if (
                            request.url.includes('renovarToken') &&
                            request.url.includes('validarToken')
                        ) {
                            this.messageService.add({
                                life: 6000,
                                severity: 'warn',
                                summary: 'ERROR 500',
                                detail: error.statusText,
                            });
                        }
                    }

                    if (error instanceof HttpErrorResponse && error.status === 412) {
                        this.messageService.clear();
                        if (
                            request.url.includes('renovarToken') &&
                            request.url.includes('validarToken')
                        ) {
                            this.messageService.add({
                                life: 6000,
                                severity: 'error',
                                summary: 'Error  ' + JSON.stringify(error.error.httpCode),
                                detail: JSON.stringify(error.error.readableMsg),
                            });
                        }
                    }
                }
            )
        );
    }
}
