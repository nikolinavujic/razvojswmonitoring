import { Injectable, signal } from '@angular/core';

// @Injectable: klasa moze da se ubaci preko inject()
// providedIn: 'root': Angular pravi jednu instancu za celu aplikaciju (singleton), pa sve komponente dele iste podatke
@Injectable({
  providedIn: 'root'
})
export class ConfigService {

  // signali: kad se signal promeni, Angular sam osvezi prikaz, bez obzira odakle je promena dosla
  // privatni signali mogu da se menjaju samo unutar servisa...
  private readonly configComponentVisitsState = signal(0);
  private readonly userNameState = signal('');

  // ...a spolja se vide samo kao readonly: komponente mogu da ih citaju (userName()), ali ne i da pozovu set()
  readonly configComponentVisits = this.configComponentVisitsState.asReadonly();
  readonly userName = this.userNameState.asReadonly();

  incrementConfigComponentVisits(): void {
    this.configComponentVisitsState.update(visits => visits + 1);
  }

  setUserName(userName: string): void {
    this.userNameState.set(userName);
  }

}
