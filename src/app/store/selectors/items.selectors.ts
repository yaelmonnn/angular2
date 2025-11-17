import { createSelector, createFeatureSelector } from '@ngrx/store';
import { ItemsState, itemsFeatureKey } from '../reducers/items.reducer';

export const selectItemsFeature = createFeatureSelector<ItemsState>(itemsFeatureKey);

export const selectAllItems = createSelector(
  selectItemsFeature,
  (state) => state.collection
);
