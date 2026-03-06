"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@iconify/react';
import { useAI } from '@/hooks/useAI';
import { AIResponseCard } from '@/components/ai/AIResponseCard';

export default function GeneratorPage() {
    const { sendMessage, messages, isLoading } = useAI();
    const [topic, setTopic] = useState('');
    const [tone, setTone] = useState('Professional');
    const [length, setLength] = useState('Medium');
    const [type, setType] = useState('Blog Post');

    // We filter out user messages to only show the model's generated response
    // Or we can just use the latest message from the AI.
    const latestResponse = [...messages].reverse().find(m => m.role === 'model')?.content;

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic.trim()) return;

        const prompt = `Write a ${length.toLowerCase()} ${type.toLowerCase()} about "${topic}". The tone should be ${tone.toLowerCase()}.`;
        const systemInstruction = "You are an expert content generator. Provide only the finalized content based on the prompt without any conversational padding.";

        sendMessage(prompt, systemInstruction);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Content Generator</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Create high-quality structured content in seconds.</p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                    {/* Form Area */}
                    <div className="lg:col-span-5">
                        <Card>
                            <form onSubmit={handleGenerate}>
                                <CardHeader>
                                    <CardTitle>Configuration</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Content Type</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {['Blog Post', 'Email', 'Product Desc.', 'Social Caption'].map(t => (
                                                <Button
                                                    key={t}
                                                    type="button"
                                                    variant={type === t ? 'primary' : 'outline'}
                                                    onClick={() => setType(t)}
                                                    className="w-full text-xs h-9"
                                                >
                                                    {t}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>

                                    <Input
                                        label="Topic / Subject"
                                        placeholder="e.g. The future of AI in healthcare"
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                        required
                                    />

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Tone of Voice</label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['Professional', 'Casual', 'Creative'].map(t => (
                                                <Button
                                                    key={t}
                                                    type="button"
                                                    variant={tone === t ? 'primary' : 'outline'}
                                                    onClick={() => setTone(t)}
                                                    className="w-full text-xs h-9"
                                                >
                                                    {t}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Length</label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['Short', 'Medium', 'Long'].map(l => (
                                                <Button
                                                    key={l}
                                                    type="button"
                                                    variant={length === l ? 'primary' : 'outline'}
                                                    onClick={() => setLength(l)}
                                                    className="w-full text-xs h-9"
                                                >
                                                    {l}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>

                                    <Button type="submit" className="w-full mt-4" disabled={isLoading || !topic.trim()}>
                                        {isLoading ? <Icon icon="ph:spinner-gap-bold" className="mr-2 h-4 w-4 animate-spin" /> : <Icon icon="ph:lightning-light" className="mr-2 h-4 w-4" />}
                                        Generate Content
                                    </Button>
                                </CardContent>
                            </form>
                        </Card>
                    </div>

                    {/* Result Area */}
                    <div className="lg:col-span-7">
                        {isLoading ? (
                            <Card className="h-full min-h-[400px] flex items-center justify-center border-dashed border-2 bg-gray-50/50 dark:bg-gray-800/20">
                                <div className="text-center">
                                    <Icon icon="ph:spinner-gap-bold" className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                                    <p className="text-gray-500 font-medium animate-pulse">Generating your masterpiece...</p>
                                </div>
                            </Card>
                        ) : latestResponse ? (
                            <div className="h-full flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-lg">Generated Output</h3>
                                </div>
                                <AIResponseCard
                                    content={latestResponse}
                                    onRegenerate={() => handleGenerate({ preventDefault: () => { } } as React.FormEvent)}
                                />
                            </div>
                        ) : (
                            <Card className="h-full min-h-[400px] flex items-center justify-center border-dashed border-2 bg-gray-50/50 dark:bg-gray-800/20">
                                <div className="text-center max-w-sm px-6">
                                    <div className="h-12 w-12 bg-primary/10 rounded-none flex items-center justify-center mx-auto mb-4 text-primary">
                                        <Icon icon="ph:lightning-light" className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-medium text-lg mb-2">Ready to generate</h3>
                                    <p className="text-sm text-gray-500">Fill out the configuration on the left and click generate to see the AI magic.</p>
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
