import {
  AsyncPipe,CurrencyPipe,DatePipe,DecimalPipe,LowerCasePipe,SlicePipe,UpperCasePipe,TitleCasePipe,PercentPipe,JsonPipe,KeyValuePipe,I18nPluralPipe,I18nSelectPipe} from '@angular/common';

import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [
    NgFor,
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    SlicePipe,
    AsyncPipe,
    JsonPipe,
    KeyValuePipe,
    I18nPluralPipe,
    I18nSelectPipe
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  presentDate = new Date();
  price = 20000;
  fruits = ['Apple', 'Banana', 'Mango', 'Orange'];
  decimalnum1 = 5.6789;
  decimalnum2 = 123456789.98765;

  time$ = interval(1000).pipe(
    map(() => new Date())
  );
  titleText = 'angular pipes demo example';

  completionRate = 0.75;
  growthRate = 0.1234;

  fruit = ['Apple', 'Banana', 'Orange'];

}

