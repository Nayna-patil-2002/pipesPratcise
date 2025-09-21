import { Component, OnInit } from '@angular/core';
import { Icricketer } from '../model/filter';
import { cricketers } from '../const/filter';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss']
})
export class FilterComponent implements OnInit {
   cricketerArr:Array<Icricketer>=cricketers
   searchvalue: string = '';
  searchBy:string='name';
  constructor() { }

  ngOnInit(): void {

  }

}
