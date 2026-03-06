import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SavedPrompt {
    id: string;
    title: string;
    content: string;
    category: string;
}

interface PromptState {
    savedPrompts: SavedPrompt[];
}

const initialState: PromptState = {
    savedPrompts: [
        {
            id: "1",
            title: "Blog Intro Template",
            content: "Write an engaging blog introduction about [topic]. Ensure the tone is [tone].",
            category: "Marketing"
        },
        {
            id: "2",
            title: "Email Outreach",
            content: "Draft a cold email for [product] aimed at [target audience]. It should be concise and professional.",
            category: "Sales"
        },
        {
            id: "3",
            title: "Code Refactor",
            content: "Review the following code and suggest improvements for better performance and readability: [code]",
            category: "Development"
        }
    ],
};

export const promptSlice = createSlice({
    name: 'prompts',
    initialState,
    reducers: {
        addSavedPrompt: (state, action: PayloadAction<SavedPrompt>) => {
            state.savedPrompts.push(action.payload);
        },
        deleteSavedPrompt: (state, action: PayloadAction<string>) => {
            state.savedPrompts = state.savedPrompts.filter(prompt => prompt.id !== action.payload);
        },
        updateSavedPrompt: (state, action: PayloadAction<SavedPrompt>) => {
            const index = state.savedPrompts.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.savedPrompts[index] = action.payload;
            }
        }
    },
});

export const { addSavedPrompt, deleteSavedPrompt, updateSavedPrompt } = promptSlice.actions;
export default promptSlice.reducer;
