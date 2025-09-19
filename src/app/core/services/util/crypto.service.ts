import { Injectable } from '@angular/core';
import * as CryptoJs from 'crypto-js';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CryptoService {

    private secretKey = environment.secretKeyCrypt;

    constructor() { }

    encrypt(dataString: string) {
        return dataString !== undefined ? CryptoJs.AES.encrypt(dataString, this.secretKey).toString() : undefined;
    }

    decrypt(dataEncrypt: string, isObj: boolean) {
        let decryptData;
        if (dataEncrypt) {
            const bytes = CryptoJs.AES.decrypt(dataEncrypt, this.secretKey);
            decryptData = isObj ? JSON.parse(bytes.toString(CryptoJs.enc.Utf8)) : bytes.toString(CryptoJs.enc.Utf8);
        }

        return decryptData;
    }
}
