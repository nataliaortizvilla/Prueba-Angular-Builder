import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { FormGroup } from '@angular/forms';

@Injectable({
    providedIn: 'root'
})
export class UtilsService {

    constructor() {
        //
    }

    /**
     * Se define el valor que indica si la aplicacion esta corriendo en CORDOVA o un BROWSER
     */
    static get obtenerPlataforma(): string {
        const isCordovaApp = document.URL.indexOf('http://') === -1 && document.URL.indexOf('https://') === -1;
        return (isCordovaApp) ? 'CORDOVA' : 'PC';

    }

    createParams(object: any): HttpParams {
        let params = new HttpParams();

        for (const key in object) {
            if (object.hasOwnProperty(key)) {
                params = params.set(key, object[key]);
            }
        }
        return params;
    }

    markAllDirty(form: FormGroup): void {
        for (const key in form.controls) {
            if (form.controls.hasOwnProperty(key)) {
                const element = form.controls[key];
                element.markAsDirty();
            }
        }
    }

    hasTask(task: number): boolean {
        const taskPermissionList = JSON.parse(localStorage.getItem('taskPermissionList'));
        return taskPermissionList ? taskPermissionList?.some((v: number) => v === task) : false;
    }

    nombreACampoParamForm(str: string): string {
        const array = str.split('_');
        let strTmp = array.join(' ');
        strTmp = strTmp.toLowerCase().split(' ').map((word) => {
            return word.replace(word[0], word[0].toUpperCase());
        }).join('');
        return strTmp.replace(strTmp[0], strTmp[0].toLowerCase());
    }

    nombreACampoParam(str: string): string {
        const uperCase = str.trim()
        const regEx = /\W+|(?=[A-Z])|_/g
        return uperCase.split(regEx).join('_').toUpperCase();
    }

    isEmpty(val): boolean {
        return val === '' || val === null || val !== val;
    }

    isEmptyList(list): boolean {
        return !list || list.length === 0;
    }

    esDispositivoMovil(): boolean {
        const ua = navigator.userAgent;
        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua)) {
            return true;
        } else {
            return false;
        }
    }
}
