// src/app/components/item-list/item-list.component.ts
import { Component, OnInit } from '@angular/core';
import { ItemService } from '../../services/item.service';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-item-list',
  template: `
    <StackLayout>
      <TextField [(ngModel)]="searchText" hint="Buscar"></TextField>
      <Button text="Buscar" (tap)="search()"></Button>

      <ListView [items]="items">
        <ng-template let-item="item">
          <GridLayout columns="*, auto, auto">
            <Label [text]="item.title" col="0"></Label>
            <Button text="★" col="1" (tap)="toggleFavorite(item)"></Button>
            <Button text="Leer ahora" col="2" (tap)="readNow(item)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class ItemListComponent implements OnInit {
  items: any[] = [];
  searchText: string = '';

  constructor(private itemService: ItemService, private store: Store<any>) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getItems().subscribe(data => this.items = data);
  }

  search() {
    this.itemService.getItems(this.searchText).subscribe(data => this.items = data);
  }

  toggleFavorite(item: any) {
    let favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!favs.find((f: any) => f.id === item.id)) favs.push(item);
    localStorage.setItem('favorites', JSON.stringify(favs));
  }

  readNow(item: any) {
    this.store.dispatch({ type: '[Items] Read Now', payload: item });
  }
}
