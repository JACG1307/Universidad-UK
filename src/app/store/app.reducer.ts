import { createReducer, on } from '@ngrx/store'
import { initialAppState } from './app.state'
import { clearReadingNow, readNow } from './app.actions'

export const appReducer = createReducer(
  initialAppState,

  on(readNow, (state, { book }) => {
    const exists = state.readingNow.some(
      (item) => item.id === book.id,
    )

    if (exists) {
      return state
    }

    return {
      ...state,
      readingNow: [...state.readingNow, book],
    }
  }),

  on(clearReadingNow, (state) => ({
    ...state,
    readingNow: [],
  })),
)
