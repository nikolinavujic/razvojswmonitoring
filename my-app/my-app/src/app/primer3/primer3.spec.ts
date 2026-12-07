import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Primer3 } from './primer3';

describe('Primer3', () => {
  let fixture: ComponentFixture<Primer3>;
  let component: Primer3;
  let el: HTMLElement;

  const addName = (name: string) => {
    component.newName.set(name);
    component.addName();
    fixture.detectChanges();
  };

  const listedNames = () =>
    Array.from(el.querySelectorAll('li')).map((li) => li.textContent?.trim());

  beforeEach(() => {
    fixture = TestBed.createComponent(Primer3);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('checkbox prikazuje i sakriva prezime', () => {
    const checkbox = el.querySelector<HTMLInputElement>('#showSurname')!;
    expect(el.textContent).toContain('Kliknite na checkbox');
    expect(el.textContent).not.toContain('PERIC');

    checkbox.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('Prezime: PERIC');

    checkbox.click();
    fixture.detectChanges();
    expect(el.textContent).not.toContain('PERIC');
  });

  it('klik na labelu takodje menja checkbox', () => {
    el.querySelector<HTMLLabelElement>('label[for="showSurname"]')!.click();
    fixture.detectChanges();
    expect(component.showSurname()).toBe(true);
  });

  it('checkbox prati showSurname i kada se signal promeni iz koda', () => {
    const checkbox = el.querySelector<HTMLInputElement>('#showSurname')!;
    expect(checkbox.checked).toBe(false);

    component.showSurname.set(true);
    fixture.detectChanges();
    expect(checkbox.checked).toBe(true);
    expect(el.textContent).toContain('Prezime: PERIC');
  });

  it('dodaje imena u listu i prazni polje za unos', () => {
    addName('Ana');
    addName('  Mika  ');

    expect(listedNames()).toEqual(['Ana', 'Mika']);
    expect(component.newName()).toBe('');
  });

  it('ne dodaje prazno ime', () => {
    addName('');
    addName('   ');
    expect(component.names()).toEqual([]);
  });

  it('brise samo kliknuti red, cak i kad postoje duplikati', () => {
    addName('Ana');
    addName('Ana');
    addName('Mika');

    el.querySelectorAll<HTMLInputElement>('li input')[1].click();
    fixture.detectChanges();

    expect(component.names()).toEqual(['Ana', 'Mika']);
    expect(listedNames()).toEqual(['Ana', 'Mika']);
  });
});
