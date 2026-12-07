import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-primer2',
  templateUrl: './primer2.html',
  styleUrl: './primer2.css',
  imports: [FormsModule],
})
export class Primer2 implements OnInit {
  name = signal('Pera');
  isDisabled = signal(true);

  ngOnInit(): void {
    setTimeout(() => {
      this.isDisabled.set(false);
    }, 2000);
  }

  rename(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
  }
}
