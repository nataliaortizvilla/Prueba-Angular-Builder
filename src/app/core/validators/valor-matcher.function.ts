import {AbstractControl} from '@angular/forms';

export function valorMatcher(c: AbstractControl): { [key: string]: boolean } | null {
    const inputControl = c.get('valor');
    const confirmControl = c.get('confValor');
    if (inputControl.pristine || confirmControl.pristine) {
        return null;
    }

    if (inputControl.value === confirmControl.value) {
        return null;
    }
    return {match: true};
}
