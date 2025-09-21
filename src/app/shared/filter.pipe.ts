import { Pipe, PipeTransform } from '@angular/core';
import { Icricketer } from './model/filter';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value:Array<Icricketer>, searchvalue:string, searchBy:string):Array<Icricketer> {
     if(!searchvalue){
            return value
        }

        if(!value){
            return[]
        }

        let filterArr=value.filter((player)=>
          (player as any)[searchBy].toString().toLowerCase().includes(searchvalue.toLowerCase()));
        return filterArr
  }


}
