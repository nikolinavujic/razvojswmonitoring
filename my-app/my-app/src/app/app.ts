import { Component } from '@angular/core';
import { Primer1 } from './primer1/primer1';
import { Primer2 } from './primer2/primer2';
import { Primer3 } from './primer3/primer3';
import { Primer4 } from './primer4/primer4';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Primer1, Primer2, Primer3, Primer4],
})
export class App {}
