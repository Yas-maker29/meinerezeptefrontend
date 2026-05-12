import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css']
})
export class RecipeListComponent {

  recipes = [
    {
      name: 'Pasta Carbonara',
      color: '#ff6a00',
      ingredients: ['Pasta', 'Ei', 'Parmesan', 'Speck']
    },
    {
      name: 'Gemischter Salat',
      color: '#00ff88',
      ingredients: ['Salat', 'Tomaten', 'Gurke']
    },
    {
      name: 'Pfannkuchen',
      color: '#00aaff',
      ingredients: ['Milch', 'Mehl', 'Ei']
    },
    {
      name: 'Burger',
      color: '#cc66ff',
      ingredients: ['Brot', 'Fleisch', 'Käse']
    }
  ];

  selectedRecipe: any = null;
  editedRecipe: any = null;
  newIngredient: string = '';

  showAddModal = false;

  newRecipeName = '';

  openRecipe(recipe: any) {

    this.selectedRecipe = recipe;

    this.editedRecipe = {
      ...recipe,
      ingredients: [...recipe.ingredients]
    };
  }

  closeRecipe() {

    this.selectedRecipe = null;

    this.editedRecipe = null;

    this.newIngredient = '';
  }
saveEditedRecipe() {

  this.selectedRecipe.ingredients = [
    ...this.editedRecipe.ingredients
  ];

  this.closeRecipe();
}

  addIngredient() {

    if (!this.editedRecipe) return;

    if (this.newIngredient.trim() !== '') {

      this.editedRecipe.ingredients.push(this.newIngredient);

      this.newIngredient = '';
    }
  }

 removeIngredient(index: number) {

   if (!this.editedRecipe) return;

   this.editedRecipe.ingredients.splice(index, 1);
 }

  openAddRecipeModal() {
    this.showAddModal = true;
  }

  closeAddRecipeModal() {
    this.showAddModal = false;
    this.newRecipeName = '';
  }
 deleteRecipe(recipe: any, event: Event) {


   event.stopPropagation();
   this.recipes = this.recipes.filter(r => r !== recipe);
 }
  saveRecipe() {

    if (this.newRecipeName.trim() !== '') {

      this.recipes.push({
        name: this.newRecipeName,
        color: this.getRandomColor(),
        ingredients: []
      });

      this.closeAddRecipeModal();
    }
  }

  getRandomColor(): string {

    const colors = [
      '#ff6a00',
      '#00ff88',
      '#00aaff',
      '#cc66ff',
      '#ff4081',
      '#00e5ff'
    ];

    return colors[Math.floor(Math.random() * colors.length)];
  }

}
