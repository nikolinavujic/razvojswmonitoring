import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Primer2 } from './primer2';

describe('Primer2', () => {
  let fixture: ComponentFixture<Primer2>;
  let modelInput: HTMLInputElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Primer2);
    fixture.detectChanges();
    await fixture.whenStable();
    modelInput = fixture.nativeElement.querySelectorAll('input')[0];
  });

  it('ngModel upisuje vrednost iz modela u input', () => {
    expect(modelInput.value).toBe('Pera');
  });

  it('ngModel upisuje vrednost iz inputa u model (two-way binding)', () => {
    modelInput.value = 'Zika';
    modelInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.componentInstance.name()).toBe('Zika');
    expect(fixture.nativeElement.textContent).toContain('Ime: Zika');
  });

  it('promena modela se vidi u inputu', async () => {
    fixture.componentInstance.name.set('Laza');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(modelInput.value).toBe('Laza');
  });
});
