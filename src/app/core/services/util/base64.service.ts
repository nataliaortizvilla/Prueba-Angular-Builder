import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Base64Service {

  /**
   * Funcion para autenticar el usuario
   * @param  input cadena
   * @return string
   */
  encode(input: string): string {
    return btoa(encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      const num = parseInt('0x' + p1, 16); // read num
      return String.fromCharCode(num);
    }));
  }

  /**
   * Funcion para verificar si el usuario tiene acceso al servicio correspondiente
   * @param input cadena
   * @return string
   */
  decode(input: string): string {
    let output = input.replace(/-/g, '+').replace(/_/g, '/');
    switch (output.length % 4) {
      case 0:
        break;
      case 2:
        output += '==';
        break;
      case 3:
        output += '=';
        break;
      default:
        throw new Error('Illegal base64url string!');
    }
    const result = window.atob(output);
    try {
      return decodeURIComponent(escape(result));
    } catch (err) {
      return result;
    }
  }

}
