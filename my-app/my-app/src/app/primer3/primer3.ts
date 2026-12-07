import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-primer3',
  templateUrl: './primer3.html',
  styleUrl: './primer3.css',
  imports: [FormsModule],
})
export class Primer3 {
  name = signal('Pera');
  surname = signal('Peric');
  showSurname = signal(false);
  newName = signal('');
  names = signal<string[]>([]);

  // Racuna se iznova samo kada se surname promeni
  upperSurname = computed(() => this.surname().toUpperCase());

  onShowSurnameChange(): void {
    // update() racuna novu vrednost na osnovu trenutne
    this.showSurname.update((show) => !show);
  }

  addName(): void {
    const name = this.newName().trim();
    if (!name) {
      return;
    }
    // Signal ne primecuje izmenu postojeceg niza (push), pa pravimo novi niz
    this.names.update((names) => [...names, name]);
    this.newName.set('');
  }

  // Brisemo po indeksu, da bi se obrisao samo kliknuti red, cak i ako postoje duplikati
  removeName(index: number): void {
    this.names.update((names) => names.filter((_, i) => i !== index));
  }
}
