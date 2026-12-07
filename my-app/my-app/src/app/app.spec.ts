import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('prikazuje sve primere', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;

    for (const selector of [
      'app-primer1',
      'app-primer2',
      'app-primer3',
      'app-primer4',
      'app-primer5',
    ]) {
      expect(el.querySelector(selector)).toBeTruthy();
    }
  });
});
