import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { DatePipe } from '@angular/common';
import { PasswordPipe } from '../../pipes/password-pipe';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [FormsModule, DatePipe, PasswordPipe]
})
export class Home {

  date: Date = new Date();

  // Pravilo za zoneless:
  // - Ako polje menjas samo iz dogadjaja u sablonu ((click), (submit), [(ngModel)]), obicno polje je dovoljno.
  // - Ako ga menjas iz bilo cega asinhronog, mora da bude signal (ili async pipe).
  primaryColor: string = 'blue';
  boldTextEnabled: boolean = true;

}
