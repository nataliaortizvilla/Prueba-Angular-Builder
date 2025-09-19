import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
    providedIn: 'root'
})
export class FormErrorsService {

    constructor() { }

    public errorMensaje(form: FormGroup, controlName: string): any {
        const errorName: string = Object.keys(form.controls[controlName].errors)[0];
        const error: any = Object.values(form.controls[controlName].errors)[0];

        const mensajes = {
            required: () => `required`,
            pattern: () => `pattern`,
            minlength: () => `minlength`,
            maxlength: () => `maxlength`,
            email: () => `email`,
            emailValidation: () => `emailValidation`,
            listaAutocompletarValidation: () => `listaAutocompletarValidation`,
            min: () => `min`,
        };

        return (mensajes.hasOwnProperty(errorName)) ? mensajes[errorName](error) : 'sinDefinir';
    }

    public mostrarError(form: FormGroup, controlName: string): boolean {
        const controlForm = form.controls[controlName];
        if (!controlForm.errors) { return false; }
        return controlForm.hasError(Object.keys(controlForm.errors)[0]);
    }

    public validarCampo(form: FormGroup, controlName: string): boolean {
        return (form.get(controlName).valid || !form.get(controlName).touched
            || form.get(controlName).disabled);
    }

    public validarError(form: FormGroup, controlName: string): boolean {
        return (form.get(controlName).invalid && (form.get(controlName).touched || form.get(controlName).dirty));
    }

    public validarErrorEditar(form: FormGroup, controlName: string): boolean {
        return form.get(controlName).invalid && form.get(controlName).untouched;
    }

    public mostrarErroresCampo(form: FormGroup, controlName: string): boolean {
        return (this.mostrarError(form, controlName)
            && this.validarError(form, controlName));
    }

    public validarErroresCampo(form: FormGroup, controlName: string, key = 'id'): boolean {
        return this.validarCampo(form, controlName)
            && !(form.contains(key) && this.validarErrorEditar(form, controlName));
    }

}
