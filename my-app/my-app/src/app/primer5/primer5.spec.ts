import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Primer5 } from './primer5';

describe('Primer5 (dete)', () => {
  let fixture: ComponentFixture<Primer5>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Primer5);
  });

  it('prikazuje vrednost primljenu od roditelja', () => {
    fixture.componentRef.setInput('receivedFromParent', 'Zdravo');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Poslato od roditelja: Zdravo');
  });

  it('emituje unetu vrednost roditelju', () => {
    const emitted: string[] = [];
    fixture.componentInstance.childEmitter.subscribe((value) => emitted.push(value));
    fixture.detectChanges();

    const [textInput, button] = Array.from(
      fixture.nativeElement.querySelectorAll('input'),
    ) as HTMLInputElement[];
    textInput.value = 'Test';
    button.click();

    expect(emitted).toEqual(['Test']);
  });
});
