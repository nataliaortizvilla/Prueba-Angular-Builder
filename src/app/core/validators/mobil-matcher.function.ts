import {AbstractControl} from '@angular/forms';

export function mobilMatcher(c: AbstractControl): { [key: string]: boolean } | null {
    const numCelularControl = c.get('numCelular');
    const confirmControl = c.get('confNumCelular');
    if (numCelularControl.pristine || confirmControl.pristine) {
        return null;
    }

    if (numCelularControl.value === confirmControl.value) {
        return null;
    }
    return {'match': true};
}
