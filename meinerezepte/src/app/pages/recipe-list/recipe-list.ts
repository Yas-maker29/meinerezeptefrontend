import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css']
})
export class RecipeListComponent {

  recipes = [
    { id: '1', name: 'Pizza' },
    { id: '2', name: 'Pasta' }
  ];

  addRecipe() {
    this.recipes.push({
      id: Date.now().toString(),
      name: 'Neues Rezept'
    });
  }
}
