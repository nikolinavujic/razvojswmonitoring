import { Component, OnInit, computed, signal } from '@angular/core';

@Component({
  selector: 'app-primer1',
  templateUrl: './primer1.html',
  styleUrl: './primer1.css',
})
export class Primer1 implements OnInit {
  // Signal je "reaktivna" vrednost - kada se promeni, Angular zna da treba osveziti prikaz
  // (nije potreban zone.js niti ChangeDetectionStrategy.Eager)
  name = signal('Pera');
  isDisabled = signal(true);

  // computed() je signal izveden iz drugih signala - pamti vrednost i racuna je iznova
  // samo kada se name promeni
  upperName = computed(() => this.name().toUpperCase());

  // Poziva se posle instanciranja, dakle posle konstruktora
  ngOnInit(): void {
    setTimeout(() => {
      // set() menja vrednost signala i zakazuje osvezavanje prikaza
      this.isDisabled.set(false);
    }, 2000);
  }

  rename(event: Event): void {
    // Target je objekat za koji je event vezan
    this.name.set((event.target as HTMLInputElement).value);
  }
}
