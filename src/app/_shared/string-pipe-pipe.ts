import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stringPipe',
  standalone: false,
})
export class StringPipePipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
