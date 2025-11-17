import { createReducer, on } from '@ngrx/store';
import { addItem, removeItem, voteUp, voteDown } from '../actions/items.actions';
import { Item } from '../../models/item.model';

export const itemsFeatureKey = 'items';

export interface ItemsState {
  collection: Item[];
}

export const initialState: ItemsState = {
  collection: []
};

export const itemsReducer = createReducer(
  initialState,
  on(addItem, (state, { item }) => ({
    ...state,
    collection: [...state.collection, item]
  })),
  on(removeItem, (state, { id }) => ({
    ...state,
    collection: state.collection.filter(i => i.id !== id)
  })),
  on(voteUp, (state, { id }) => ({
    ...state,
    collection: state.collection.map(i => i.id === id ? { ...i, votesUp: i.votesUp + 1 } : i)
  })),
  on(voteDown, (state, { id }) => ({
    ...state,
    collection: state.collection.map(i => i.id === id ? { ...i, votesDown: i.votesDown + 1 } : i)
  }))
);
