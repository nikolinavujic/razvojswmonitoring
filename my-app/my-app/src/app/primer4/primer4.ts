import { Component, signal } from '@angular/core';
import { Primer5 } from '../primer5/primer5';

@Component({
  selector: 'app-primer4',
  templateUrl: './primer4.html',
  styleUrl: './primer4.css',
  imports: [Primer5],
})
export class Primer4 {
  fromParentToChild = signal('From Parent To Child');
  fromChildToParent = signal('');

  changeValue(newValue: HTMLInputElement): void {
    this.fromParentToChild.set(newValue.value);
  }

  receiveValue(newValue: string): void {
    this.fromChildToParent.set(newValue);
  }
}
