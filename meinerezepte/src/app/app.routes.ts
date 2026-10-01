//In app.routes.ts ist aktuell keine Route definiert. routes ist leer.
import { Routes } from '@angular/router';

export const routes: Routes = [];
//Meine app.routes.ts enthält momentan keine Routen (routes: []).
//Die Root-Seite wird über die Root-Komponente App geladen.
//Welche Komponente tatsächlich auf der Startseite erscheint,
//ist in app.html festgelegt.
//app.config.ts aktiviert zwar den Angular Router mit provideRouter(routes),
//aber weil das Routes-Array leer ist,
//definiert app.routes.ts momentan keine Seite.
