import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { addItem, removeItem, voteUp, voteDown } from '../../store/actions/items.actions';
import { Item } from '../../models/item.model';
import { Observable } from 'rxjs';
import { selectAllItems } from '../../store/selectors/items.selectors';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  items$: Observable<Item[]>;

  constructor(private store: Store) {
    this.items$ = this.store.select(selectAllItems);
  }

  // método que "recibe" el evento emitido por el hijo (requisito 6)
  onItemCreated(item: Item) {
    // dispatch para agregar al store
    this.store.dispatch(addItem({ item }));
  }

  remove(id: string) {
    this.store.dispatch(removeItem({ id }));
  }

  upvote(id: string) {
    this.store.dispatch(voteUp({ id }));
  }

  downvote(id: string) {
    this.store.dispatch(voteDown({ id }));
  }
}
