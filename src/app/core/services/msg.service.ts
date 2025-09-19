import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class MsgService {

    constructor(private messageService: MessageService, private translate: TranslateService,) { }

    successSaved(){
        this.messageService.add({ severity: 'success', detail: this.translate.instant('SUCCESSFULLY SAVED') })
    }

    successUpdated(){
        this.messageService.add({ severity: 'success', detail: this.translate.instant('SUCCESSFULLY UPDATED') })
    }

    successDeleted(){
        this.messageService.add({ severity: 'success', detail: this.translate.instant('SUCCESSFULLY DELETED') })
    }

    successValidate() {
        this.messageService.add({ severity: 'success', detail: this.translate.instant('SUCCESSFULLY VALIDATED') })
    }

    failAction(text?: any){
        this.messageService.add({ severity: 'error', detail: (text) ? text : this.translate.instant('FAILED ACTION') })
    }

    clear(){
        this.messageService.clear()
    }
}
