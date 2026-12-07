import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-primer5',
  templateUrl: './primer5.html',
  styleUrl: './primer5.css',
})
export class Primer5 {
  // Sa input() oznacavamo atribute u koje moze biti upisana vrednost iz roditeljske komponente.
  // input() vraca signal, pa se vrednost cita pozivom: receivedFromParent()
  readonly receivedFromParent = input<string>('');

  // Sa output() oznacavamo dogadjaje (emitter-e) na koje roditelj moze da reaguje
  readonly childEmitter = output<string>();

  sendValue(newValue: HTMLInputElement): void {
    this.childEmitter.emit(newValue.value);
  }
}
