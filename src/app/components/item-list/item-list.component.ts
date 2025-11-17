import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html'
})
export class ItemListComponent {
  @Input() items: Item[] | null = [];
  @Output() remove = new EventEmitter<string>();
  @Output() upvote = new EventEmitter<string>();
  @Output() downvote = new EventEmitter<string>();
}
