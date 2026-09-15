import { Book } from '../services/book-api.service'

export interface AppState {
  readingNow: Book[]
}

export const initialAppState: AppState = {
  readingNow: [],
}
