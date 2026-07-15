import { Pipe, PipeTransform } from "@angular/core";




@Pipe({
    name: 'exponential',
    pure: true,
    standalone:false
})
export class ExponentialPipe implements PipeTransform {

    transform(value: any, ...args: any[]) {
        let arg1 = args[0];
        if (!isNaN(arg1)) {
            return Math.pow(value, arg1);
        } else if (arg1 == 0) {
            return 1;
        } else {
            return value;
        }
    }
}