//Hier wird RecipeListComponent importiert:
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RecipeListComponent } from './pages/recipe-list/recipe-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RecipeListComponent],
  templateUrl: './app.html'
})
export class App {}

