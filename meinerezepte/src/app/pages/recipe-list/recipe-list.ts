import { Component, OnInit , ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css']
})
export class RecipeListComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {
    console.log('RecipeListComponent wurde gestartet');
    this.loadRecipes();
  }
  loadRecipes() {
    this.http.get<any[]>('http://localhost:3000/api/recipes')
      .subscribe({
        next: (data) => {
          this.recipes = data;

          console.log('Rezepte vom Backend:', data);

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Fehler beim Laden der Rezepte:', error);
        }
      });
  }
  recipes: any[] = [];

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

  if (!this.selectedRecipe) {
    return;
  }

  const updatedIngredients = [
    ...this.editedRecipe.ingredients
  ];

  this.http.put(
    `http://localhost:3000/api/recipes/${this.selectedRecipe._id}`,
    {
      ingredients: updatedIngredients
    }
  ).subscribe({
    next: (response) => {

      console.log('Zutaten erfolgreich aktualisiert:', response);

      this.loadRecipes();

      this.closeRecipe();
    },

    error: (error) => {

      console.error(
        'Fehler beim Aktualisieren der Zutaten:',
        error
      );

    }
  });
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

    if (this.newRecipeName.trim() === '') {
      return;
    }

    const newRecipe = {
      name: this.newRecipeName.trim(),
      ingredients: []
    };

    this.http.post<any>(
      'http://localhost:3000/api/recipes',
      newRecipe
    ).subscribe({
      next: (response) => {

        console.log('Rezept gespeichert:', response);

        this.loadRecipes();

        this.closeAddRecipeModal();
      },

      error: (error) => {

        console.error('Fehler beim Speichern:', error);

      }
    });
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
