import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule],   // 👈 DAS FEHLT BEI DIR
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css']
})
export class RecipeListComponent {

  recipes = [
    {
      name: 'Pasta Carbonara',
      color: '#ff6a00'
    },
    {
      name: 'Gemischter Salat',
      color: '#00ff88'
    },
    {
      name: 'Pfannkuchen',
      color: '#00aaff'
    },
    {
      name: 'Burger',
      color: '#cc66ff'
    }
  ];

  selectedRecipe: any = null;

  openRecipe(recipe: any) {
    this.selectedRecipe = recipe;
  }

  closeRecipe() {
    this.selectedRecipe = null;
  }

  addRecipe() {
    alert('Add Recipe clicked');
  }
}
