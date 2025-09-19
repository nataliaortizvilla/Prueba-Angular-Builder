import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'createArrayForm'
})
export class CreateArrayFormPipe implements PipeTransform {

    transform(text:string, count: number): any {
        let array: any = {};
        for (let index = 0; index < count; index++) {
            array[(text + (index + 1))] = [''];
        }
        return array;
    }
}