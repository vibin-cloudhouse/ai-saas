import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface HistoryItem {
    id: string;
    prompt: string;
    response: string;
    date: number;
}

interface HistoryState {
    prompts: HistoryItem[];
}

const initialState: HistoryState = {
    prompts: [],
};

export const historySlice = createSlice({
    name: 'history',
    initialState,
    reducers: {
        addHistoryItem: (state, action: PayloadAction<HistoryItem>) => {
            state.prompts.unshift(action.payload); // Add to the top
        },
        deleteHistoryItem: (state, action: PayloadAction<string>) => {
            state.prompts = state.prompts.filter(item => item.id !== action.payload);
        },
        clearHistory: (state) => {
            state.prompts = [];
        },
        setHistory: (state, action: PayloadAction<HistoryItem[]>) => {
            state.prompts = action.payload;
        }
    },
});

export const { addHistoryItem, deleteHistoryItem, clearHistory, setHistory } = historySlice.actions;
export default historySlice.reducer;
