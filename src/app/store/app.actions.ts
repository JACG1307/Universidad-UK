import {
  createAction,
  props,
} from '@ngrx/store'
import type { Book } from '../models/book.model'

export const readNow = createAction(
  '[Favorites] Read Now',
  props<{ book: Book }>(),
)

export const clearReadingNow = createAction(
  '[Home] Clear Reading Now',
)
