import { createAction, props } from '@ngrx/store';
import { Item } from '../../models/item.model';

export const addItem = createAction('[Items] Add Item', props<{ item: Item }>());
export const removeItem = createAction('[Items] Remove Item', props<{ id: string }>());
export const voteUp = createAction('[Items] Vote Up', props<{ id: string }>());
export const voteDown = createAction('[Items] Vote Down', props<{ id: string }>());
