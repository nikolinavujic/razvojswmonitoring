import {CanActivateFn, CanDeactivateFn} from '@angular/router';

export const authGuard: CanActivateFn = () => {
  console.log('canActivate')

  localStorage.setItem('item1', 'value1'); //  localStorage se pamti na nivou brauzera
  console.log(localStorage.getItem('item1'));
  // localStorage.removeItem('item1');

  // Za preusmeravanje guard vraca UrlTree umesto da sam poziva navigate:
  // return inject(Router).createUrlTree(['configuration']);
  return true;
}

export const authDeactivateGuard: CanDeactivateFn<unknown> = () => {
  return true;
}
