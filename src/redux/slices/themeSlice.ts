import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ThemeState {
    darkMode: boolean;
}

// Default to dark mode for an AI SaaS
const initialState: ThemeState = {
    darkMode: true,
};

export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.darkMode = !state.darkMode;
        },
        setTheme: (state, action: PayloadAction<boolean>) => {
            state.darkMode = action.payload;
        },
    },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
