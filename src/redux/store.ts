import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import aiReducer from './slices/aiSlice';
import historyReducer from './slices/historySlice';
import promptReducer from './slices/promptSlice';

export const store = configureStore({
    reducer: {
        theme: themeReducer,
        ai: aiReducer,
        history: historyReducer,
        prompts: promptReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
