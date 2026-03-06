"use client";

import React, { useEffect, useRef } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ChatMessage } from '@/components/ai/ChatMessage';
import { ChatInput } from '@/components/ai/ChatInput';
import { useAI } from '@/hooks/useAI';
import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/Button';

export default function ChatPage() {
    const { messages, isLoading, sendMessage, clearChat } = useAI();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    return (
        <DashboardLayout>
            <div className="flex flex-col h-[calc(100vh-8rem)]">
                {/* Header Area */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-800">
                    <div>
                        <h1 className="text-2xl font-bold">AI Chat</h1>
                        <p className="text-sm text-gray-500">Powered by Google Gemini</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={clearChat} className="text-gray-500 hover:text-red-500">
                        <Icon icon="ph:trash-light" className="h-4 w-4 mr-2" />
                        Clear Chat
                    </Button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto w-full custom-scrollbar py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto">
                            <div className="h-16 w-16 bg-primary/10 rounded-none flex items-center justify-center mb-6">
                                <Icon icon="ph:robot-light" className="h-8 w-8 text-primary" />
                            </div>
                            <h2 className="text-xl font-bold mb-2">How can I help you today?</h2>
                            <p className="text-gray-500 dark:text-gray-400 mb-8">
                                Ask me to explain concepts, write code, draft emails, or brainstorm ideas.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                                {[
                                    "Explain React hooks to a beginner",
                                    "Write a cold email for a SaaS product",
                                    "How do I center a div in Tailwind?",
                                    "Brainstorm 5 blog post ideas about AI"
                                ].map(suggestion => (
                                    <button
                                        key={suggestion}
                                        onClick={() => sendMessage(suggestion)}
                                        className="p-3 text-sm text-left border border-gray-200 dark:border-gray-800 rounded-none hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-700 dark:text-gray-300"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col w-full pb-4">
                            {messages.map((message) => (
                                <ChatMessage
                                    key={message.id}
                                    role={message.role}
                                    content={message.content}
                                />
                            ))}
                            {isLoading && (
                                <ChatMessage role="model" content="" isTyping={true} />
                            )}
                            <div ref={messagesEndRef} className="h-4" />
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="pt-4 mt-auto">
                    <ChatInput onSend={sendMessage} isLoading={isLoading} />
                </div>
            </div>
        </DashboardLayout>
    );
}
