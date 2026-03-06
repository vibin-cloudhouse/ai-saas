import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the API inside the handler to ensure it grabs the latest env vars
export async function POST(req: NextRequest) {
    try {
        const apiKey = process.env.GEMINI_API_KEY || '';

        if (!apiKey) {
            return NextResponse.json(
                { error: 'Gemini API key is not configured.' },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        const body = await req.json();
        const { prompt, systemInstruction, history } = body;

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        // We use gemini-2.5-flash as the default fast and capable model
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            ...(systemInstruction && { systemInstruction })
        });

        let result;

        if (history && history.length > 0) {
            // If history is provided, we use startChat
            // The Gemini SDK expects history items to have 'role' (user or model) and 'parts' (array of text objects)
            const formattedHistory = history.map((msg: any) => ({
                role: msg.role === 'model' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            }));

            const chat = model.startChat({
                history: formattedHistory,
            });

            result = await chat.sendMessage(prompt);
        } else {
            // For single shot prompts (like Generator)
            result = await model.generateContent(prompt);
        }

        const text = result.response.text();

        return NextResponse.json({ text });

    } catch (error: any) {
        console.error("Gemini API Error:", error);
        return NextResponse.json(
            { error: error?.message || 'Failed to generate AI response' },
            { status: 500 }
        );
    }
}
