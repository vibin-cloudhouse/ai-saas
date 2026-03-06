import axios from 'axios';

export interface GeminiRequestData {
    prompt: string;
    systemInstruction?: string;
    history?: { role: 'user' | 'model'; content: string }[];
}

export const generateAIResponse = async (data: GeminiRequestData): Promise<string> => {
    try {
        const response = await axios.post('/api/gemini', data);
        return response.data.text;
    } catch (error) {
        console.error("Error generating AI response:", error);
        throw new Error(error instanceof Error ? error.message : "Failed to generate AI response.");
    }
};
