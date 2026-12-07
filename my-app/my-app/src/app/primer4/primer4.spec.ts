import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Primer4 } from './primer4';
import { Primer5 } from '../primer5/primer5';

describe('Primer4 (roditelj)', () => {
  let fixture: ComponentFixture<Primer4>;
  let parentEl: HTMLElement;
  let childEl: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Primer4);
    fixture.detectChanges();
    parentEl = fixture.nativeElement;
    childEl = fixture.debugElement.query(By.directive(Primer5)).nativeElement;
  });

  it('prosledjuje pocetnu vrednost detetu', () => {
    expect(childEl.textContent).toContain('Poslato od roditelja: From Parent To Child');
  });

  it('nova vrednost roditelja stize do deteta (input)', () => {
    const [textInput, button] = Array.from(
      parentEl.querySelectorAll<HTMLInputElement>(':scope > div > input'),
    );
    textInput.value = 'Nova vrednost';
    button.click();
    fixture.detectChanges();

    expect(childEl.textContent).toContain('Poslato od roditelja: Nova vrednost');
  });

  it('vrednost od deteta stize do roditelja (output)', () => {
    const [textInput, button] = Array.from(childEl.querySelectorAll('input'));
    textInput.value = 'Pozdrav od deteta';
    button.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.fromChildToParent()).toBe('Pozdrav od deteta');
    expect(parentEl.textContent).toContain('Primljeno od deteta: Pozdrav od deteta');
  });
});
