import { FormGroup } from "@angular/forms"
import { Observable } from "rxjs"

export abstract class FilterGridModel {

    formFilter: FormGroup
    obsTable$: Observable<any>
    cols: any[]
    actPage:number

    filter(page: number){ }

    pagination(page: number){
        this.actPage=page
        this.filter(page)
    }

    submit(){
        this.actPage=0
        this.filter(0)
    }
}
