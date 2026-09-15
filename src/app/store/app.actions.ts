import { createAction, props } from '@ngrx/store'
import { Book } from '../services/book-api.service'

export const readNow = createAction(
  '[Favorites] Read Now',
  props<{ book: Book }>(),
)

export const clearReadingNow = createAction(
  '[Home] Clear Reading Now',
)
