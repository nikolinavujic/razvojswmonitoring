import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// Aplikacija je zoneless (podrazumevano od Angulara 21), pa za detekciju promena nije potreban provider
export const appConfig: ApplicationConfig = {
  providers: [
    // Hvata greske koje nisu uhvacene (window 'error' i 'unhandledrejection') i prosledjuje ih Angular ErrorHandler-u
    provideBrowserGlobalErrorListeners(),
  ],
};
