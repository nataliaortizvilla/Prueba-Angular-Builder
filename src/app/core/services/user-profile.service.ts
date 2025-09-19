import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie';
import { CryptoService } from './util/crypto.service';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root',
})
export class UserProfileService {
    constructor(
        private httpClient: HttpClient,
        private crypto: CryptoService,
        private cookieService: CookieService
    ) { }

    getUserPrivileges(): Promise<any> {
        return this.httpClient
            .get(`${environment.apiUsuario}security/userprivileges`)
            .toPromise();
    }

    getUserLanguages(): Promise<any> {
        return this.httpClient
            .get<any>(`${environment.apiUsuario}users/user/languages`)
            .toPromise();
    }

    getUserByEmail(email: string): Promise<any> {
        return this.httpClient
            .get<any>(environment.apiUsuario + `users/user?email=${email}`)
            .toPromise();
    }

    resetPassUserEmail(
        email: string,
        newPassword: string,
        confirmPassword: string,
        recoveryToken
    ): Promise<any> {
        return this.httpClient
            .put<any>(`${environment.apiUsuario}auth/recovery`, {
                email,
                password: newPassword,
                confirmPassword,
                activationToken: recoveryToken,
            })
            .toPromise();
    }

    changePassword(password, confirmPassword, oldPassword): Promise<any> {
        const body = {
            password,
            confirmPassword,
            oldPassword,
        };
        return this.httpClient
            .put<any>(`${environment.apiJWTIncubaRest}users/user/changepassword`, body)
            .toPromise();
    }

    updateLanguage(user: any): Promise<any> {
        return this.httpClient
            .put<any>(`${environment.apiJWTIncubaRest}users/user`, user)
            .toPromise();
    }

    getRoleByeId(id: number): Promise<any> {
        return this.httpClient
            .get<any>(`${environment.apiJWTIncubaRest}roles/role/${id}`)
            .toPromise();
    }

    setName(name: string): void {
        this.cookieService.put('user-name', this.crypto.encrypt(name));
    }

    getName(): string {
        return this.crypto.decrypt(this.cookieService.get('user-name'), false);
    }

    setSistema(name: string): void {
        localStorage.setItem('user-system', name);
    }

    getSistema(): string {
        return localStorage.getItem('user-system');
    }

    setToken(token: string): void {
        this.cookieService.put('token', token);
    }

    getToken(): string {
        return this.cookieService.get('token');
    }
}
