import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { addMessage, setLoading, setError, ChatMessage, clearMessages } from '../redux/slices/aiSlice';
import { addHistoryItem } from '../redux/slices/historySlice';
import { generateAIResponse } from '../services/geminiService';

export const useAI = () => {
    const dispatch = useDispatch();
    const { messages, isLoading, error } = useSelector((state: RootState) => state.ai);

    const sendMessage = async (prompt: string, systemInstruction?: string) => {
        if (!prompt.trim()) return;

        // Create user message
        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content: prompt,
            timestamp: Date.now()
        };

        dispatch(addMessage(userMessage));
        dispatch(setLoading(true));
        dispatch(setError(null));

        // Simple context (last 10 messages)
        const history = messages.slice(-10).map(m => ({
            role: m.role,
            content: m.content
        }));

        try {
            const aiText = await generateAIResponse({ prompt, systemInstruction, history });

            const aiMessage: ChatMessage = {
                id: crypto.randomUUID(),
                role: 'model',
                content: aiText,
                timestamp: Date.now()
            };

            dispatch(addMessage(aiMessage));

            // Also save to history for Prompt History page
            dispatch(addHistoryItem({
                id: crypto.randomUUID(),
                prompt: prompt,
                response: aiText,
                date: Date.now()
            }));

        } catch (err: any) {
            dispatch(setError(err.message || "An error occurred with the AI."));
        } finally {
            dispatch(setLoading(false));
        }
    };

    const clearChat = () => {
        dispatch(clearMessages());
    };

    return {
        messages,
        isLoading,
        error,
        sendMessage,
        clearChat
    };
};
