import { AbstractControl } from '@angular/forms'

export function domainValidator (control: AbstractControl) {
    
	if (control && control.value !== null && control.value !== undefined ) {

		const regex = /^(?!:\/\/)([a-zA-Z0-9-_]+\.)*[a-zA-Z0-9][a-zA-Z0-9-_]+\.[a-zA-Z]{2,11}?$/g
		const domain = control.value as string

		if ( !domain.match(regex) && domain.length>0 ) {            
			return { invalidReg: true}
		}
	}
	return null      
}
