import { Component, OnInit } from '@angular/core';
import {
  sum, formatText, removeChar,
  uploadStatus, textFormat, student, users, adultUsers,
} from './training';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    console.log('Сумма:', sum(5, 7));
    console.log('Статус:', uploadStatus);
    console.log(formatText('hello angular world', textFormat));
    console.log(formatText('Привет', 'uppercase'));
    console.log(removeChar('h-e-l-l-o', '-'));
    console.log('Студент:', student);
    console.log('Все:', users);
    console.log('Совершеннолетние:', adultUsers);
  }
}
