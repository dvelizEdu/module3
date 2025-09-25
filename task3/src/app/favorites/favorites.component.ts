// src/app/components/favorites/favorites.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-favorites',
  template: `
    <StackLayout>
      <Label text="Favoritos"></Label>
      <ListView [items]="favorites">
        <ng-template let-item="item">
          <GridLayout columns="*, auto">
            <Label [text]="item.title" col="0"></Label>
            <Button text="Leer ahora" col="1" (tap)="readNow(item)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class FavoritesComponent {
  favorites: any[] = JSON.parse(localStorage.getItem('favorites') || '[]');

  constructor(private store: Store<any>) {}

  readNow(item: any) {
    this.store.dispatch({ type: '[Items] Read Now', payload: item });
  }
}
