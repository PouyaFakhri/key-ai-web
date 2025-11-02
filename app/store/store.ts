import { configureStore } from '@reduxjs/toolkit';
import documentsReducer from './slices/documentsSlice';
import themeReducer from './slices/themeSlice';
import languageReducer from './slices/languageSlice';
import chatReducer from './slices/chatSlice';

export const store = configureStore({
  reducer: {
    documents: documentsReducer,
    theme: themeReducer,
    language: languageReducer,
    chat: chatReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
