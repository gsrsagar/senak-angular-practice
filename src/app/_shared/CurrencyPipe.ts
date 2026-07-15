import { Pipe, PipeTransform } from "@angular/core";





@Pipe({
    name:'currencyPipe',
    pure:true,
    standalone:false
})
export class CurrencyPipe implements PipeTransform{
    transform(value: any, ...args: any[]) {
        return value;
    }
}