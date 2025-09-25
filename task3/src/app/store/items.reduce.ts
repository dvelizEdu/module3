// src/app/store/items.reducer.ts
import { createReducer, on } from '@ngrx/store';
import { createAction, props } from '@ngrx/store';

export const readNow = createAction('[Items] Read Now', props<{ payload: any }>());

export interface State {
  readNowItems: any[];
}

export const initialState: State = {
  readNowItems: []
};

export const itemsReducer = createReducer(
  initialState,
  on(readNow, (state, { payload }) => ({
    ...state,
    readNowItems: [...state.readNowItems, payload]
  }))
);
