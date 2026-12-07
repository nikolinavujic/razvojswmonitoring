import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Primer1 } from './primer1';

describe('Primer1', () => {
  let fixture: ComponentFixture<Primer1>;
  let input: HTMLInputElement;

  beforeEach(() => {
    vi.useFakeTimers();
    fixture = TestBed.createComponent(Primer1);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('prikazuje pocetno ime', () => {
    expect(fixture.nativeElement.textContent).toContain('Ime: Pera');
  });

  it('input je zakljucan prve 2 sekunde, a zatim se otkljucava', () => {
    expect(input.disabled).toBe(true);

    vi.advanceTimersByTime(1999);
    fixture.detectChanges();
    expect(input.disabled).toBe(true);

    vi.advanceTimersByTime(1);
    fixture.detectChanges();
    expect(input.disabled).toBe(false);
  });

  it('keyup menja ime (event binding)', () => {
    input.value = 'Mika';
    input.dispatchEvent(new KeyboardEvent('keyup'));
    fixture.detectChanges();

    expect(fixture.componentInstance.name()).toBe('Mika');
    expect(fixture.nativeElement.textContent).toContain('Ime: Mika');
  });

  it('upperName vraca trenutno ime velikim slovima', () => {
    fixture.componentInstance.name.set('Mika');
    expect(fixture.componentInstance.upperName()).toBe('MIKA');
  });
});
