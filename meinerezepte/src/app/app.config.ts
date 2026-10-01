//Sie sagt Angular hauptsächlich:
//"Welche globalen Funktionen und Dienste soll meine Anwendung benutzen?"



import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
//Angular soll das Routing-System benutzen und
//dafür die Routen aus app.routes.ts verwenden.
import { provideRouter } from '@angular/router';

//holt die Routing-Konfiguration aus:app.routes.ts
//Hier wird die Frontend-URL definiert.
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes), provideHttpClient()],
};
