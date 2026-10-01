import { Component, OnInit , ChangeDetectorRef } from '@angular/core';
// OnInit: Dadurch können wir die Methode ngOnInit() verwenden.
// ChangeDetectorRef:
// Damit können wir Angular auffordern,
// die Anzeige auf der Webseite erneut zu aktualisieren.
import { HttpClient } from '@angular/common/http';
// HttpClient ermöglicht die Kommunikation mit dem Backend.
import { CommonModule } from '@angular/common';
// CommonModule stellt verschiedene Angular-Funktionen bereit. *ngIf und *ngFor

import { FormsModule } from '@angular/forms';
// FormsModule wird benötigt für: [(ngModel)]

@Component({
  // @Component sagt Angular:
  // "Die folgende Klasse ist eine Angular-Komponente."
  selector: 'app-recipe-list',
  // selector ist der Name der Komponente.
      // Wenn man irgendwo schreibt:
      // <app-recipe-list></app-recipe-list>
      // wird diese Komponente dort angezeigt.

  standalone: true,
  // Die Komponente braucht nicht zwingend ein klassisches Angular-Modul
      // wie z.B. app.module.ts.
  imports: [CommonModule, FormsModule],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css']
})
export class RecipeListComponent implements OnInit {
  // implements OnInit:
  // Bedeutet, dass diese Klasse den Angular-Lifecycle-Hook
  // ngOnInit() verwendet.
  constructor(
    private http: HttpClient,
    // http ist eine Instanz von HttpClient.
    private cdr: ChangeDetectorRef
    // um die Daten auf website überprüfen und aktualisieren
  ) {}
  ngOnInit(): void {
     // ngOnInit wird von Angular automatisch aufgerufen,
        // wenn die Komponente gestartet/initialisiert wurde.
    console.log('RecipeListComponent wurde gestartet');
    this.loadRecipes();
    // Dadurch werden beim Start der Seite
            // die Rezepte vom Backend geladen.
  }

  loadRecipes() {
    this.http.get<any[]>('http://localhost:3000/api/recipes')
    // GET-Anfrage an Backend.
    // get<any[]>
    // = Wir erwarten ein Array mit Daten zurück.
      .subscribe({
        // subscribe bedeutet:
                    // "Wenn die Antwort vom Backend kommt,
                    // dann führe entsprechenden Code aus."
        next: (data) => {
          // data enthält die Antwort vom Backend.
          this.recipes = data;

          console.log('Rezepte vom Backend:', data);

          this.cdr.detectChanges();
          // Angular soll die Oberfläche neu überprüfen.
        },
        error: (error) => {
          console.error('Fehler beim Laden der Rezepte:', error);
        }
      });
  }
  recipes: any[] = [];
  // Hier werden alle Rezepte gespeichert.
      //
      // any[] bedeutet:
      // "Ein Array mit beliebigen Objekten."
      //
      // [] bedeutet:
      // Das Array ist am Anfang leer.

  // Hier wird das aktuell ausgewählte Rezept gespeichert.
  selectedRecipe: any = null;
  // Hier wird eine Kopie des aktuell bearbeiteten Rezeptes gespeichert.
  editedRecipe: any = null;
  // Hier wird die neue Zutat gespeichert,
  newIngredient: string = '';

  // Bestimmt, ob das "Neues Rezept"-Popup angezeigt wird.
  showAddModal = false;

  // Hier wird der Name des neuen Rezeptes gespeichert.
  newRecipeName = '';

  // Diese Methode wird aufgerufen,
  // wenn der Benutzer auf eine Rezeptkarte klickt.
  openRecipe(recipe: any) {

    this.selectedRecipe = recipe;

    this.editedRecipe = {
      ...recipe,
      // Damit werden die Eigenschaften des Rezeptes
      // in ein neues Objekt kopiert.
      ingredients: [...recipe.ingredients] //ingredients wurden auch kopiert
    };
  }

  closeRecipe() {// Diese Methode schließt das Bearbeitungs-Popup.

    this.selectedRecipe = null;

    this.editedRecipe = null;

    this.newIngredient = '';
  }
saveEditedRecipe() {

  if (!this.selectedRecipe) {
    // Prüft:
    // Gibt es überhaupt ein ausgewähltes Rezept?
    return;
    //wenn nicht gar nix passiert
  }

  const updatedIngredients = [
    ...this.editedRecipe.ingredients
  ];// Kopiert die bearbeiteten Zutaten

  this.http.put(
    `http://localhost:3000/api/recipes/${this.selectedRecipe._id}`,
    {
      ingredients: updatedIngredients
      // Das Objekt, das an das Backend gesendet wird.
      // Hier aktualisieren wir nur die Zutaten.

    }
  ).subscribe({
    // Warten auf die Antwort des Backends.
    next: (response) => {
      // Wird ausgeführt,
      // wenn das Speichern erfolgreich war.
      console.log('Zutaten erfolgreich aktualisiert:', response);

      this.loadRecipes();

      this.closeRecipe();
      // Danach das Bearbeitungs-Popup schließen.
    },

    error: (error) => {

      console.error(
        'Fehler beim Aktualisieren der Zutaten:',
        error
      );

    }
  });
}

  addIngredient() {// Fügt eine neue Zutat zum bearbeiteten Rezept hinzu.

    if (!this.editedRecipe) return;
    // Wenn gerade kein Rezept bearbeitet wird:
    // Methode beenden.
    if (this.newIngredient.trim() !== '') {
      // trim() entfernt Leerzeichen am Anfang und Ende.
      // Dadurch verhindern wir,
     // dass der Benutzer nur "   " eingibt.

      this.editedRecipe.ingredients.push(this.newIngredient);
      // Die neue Zutat wird zum Array hinzugefügt.

      this.newIngredient = '';
      // Input-Feld wieder leeren.
    }
  }

 removeIngredient(index: number) {

   if (!this.editedRecipe) return;
   // Wenn kein Rezept bearbeitet wird:
   // Methode beenden.


   this.editedRecipe.ingredients.splice(index, 1);
   // Starte bei "index"
   // und lösche 1 Element.
 }

  openAddRecipeModal() {
    this.showAddModal = true;
  }

  closeAddRecipeModal() {
    this.showAddModal = false;
    // false = Popup schließen.

    this.newRecipeName = '';
    // Eingabefeld für den Rezeptnamen leeren.
  }
 deleteRecipe(recipe: any, event: Event) {

   event.stopPropagation();
   // stopPropagation() verhindert,
   // dass der Klick zur übergeordneten Rezeptkarte
   // weitergegeben wird.

   if (!recipe._id) {
     // Prüft, ob das Rezept eine ID besitzt.
     console.error('Rezept hat keine ID');
     return;
   }

   this.http.delete(
     // DELETE-Anfrage an das Backend
     `http://localhost:3000/api/recipes/${recipe._id}`
   ).subscribe({
     next: (response) => {

       console.log('Rezept erfolgreich gelöscht:', response);

       this.loadRecipes();
     },

     error: (error) => {

       console.error(
         'Fehler beim Löschen des Rezepts:',
         error
       );

     }
   });
 }
  saveRecipe() {
    // Erstellt ein komplett neues Rezept.

    if (this.newRecipeName.trim() === '') {
      // Prüft, ob der Benutzer überhaupt einen Namen
      // eingegeben hat.
      return;
    }

    const newRecipe = {
      name: this.newRecipeName.trim(),
      ingredients: []
      // Das neue Rezept startet
      // zunächst mit einer leeren Zutatenliste initialisiert.
    };

    this.http.post<any>(
      // POST-Anfrage an Backend.
      'http://localhost:3000/api/recipes',
      newRecipe
    ).subscribe({
      next: (response) => {

        console.log('Rezept gespeichert:', response);

        this.loadRecipes();
        // Alle Rezepte erneut laden.

        this.closeAddRecipeModal();
        // Neues-Rezept-Popup schließen.
      },

      error: (error) => {

        console.error('Fehler beim Speichern:', error);

      }
    });
  }

  getRandomColor(): string {
    // Diese Methode erzeugt eine zufällige Farbe

    const colors = [
      '#ff6a00',
      '#00ff88',
      '#00aaff',
      '#cc66ff',
      '#ff4081',
      '#00e5ff'
    ];

    // Hier wird eine zufällige Farbe ausgewählt.
    return colors[Math.floor(Math.random() * colors.length)];
  }

}
