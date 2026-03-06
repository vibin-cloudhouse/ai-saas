import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    content: string;
    timestamp: number;
}

interface AIState {
    messages: ChatMessage[];
    isLoading: boolean;
    error: string | null;
}

const initialState: AIState = {
    messages: [],
    isLoading: false,
    error: null,
};

export const aiSlice = createSlice({
    name: 'ai',
    initialState,
    reducers: {
        addMessage: (state, action: PayloadAction<ChatMessage>) => {
            state.messages.push(action.payload);
        },
        clearMessages: (state) => {
            state.messages = [];
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        updateLastMessage: (state, action: PayloadAction<string>) => {
            if (state.messages.length > 0) {
                state.messages[state.messages.length - 1].content = action.payload;
            }
        }
    },
});

export const { addMessage, clearMessages, setLoading, setError, updateLastMessage } = aiSlice.actions;
export default aiSlice.reducer;
