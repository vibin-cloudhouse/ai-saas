"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '../ui/Button';

interface ChatInputProps {
    onSend: (message: string) => void;
    isLoading?: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
    const [input, setInput] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [input]);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (input.trim() && !isLoading) {
            onSend(input.trim());
            setInput('');
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto'; // reset height
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    return (
        <div className="mx-auto max-w-4xl w-full">
            <form
                onSubmit={handleSubmit}
                className="relative flex items-end w-full overflow-hidden rounded-none border border-gray-200 dark:border-gray-800 bg-white dark:bg-card shadow-none transition-shadow focus-within:shadow-none focus-within:ring-1 focus-within:ring-primary/50"
            >
                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message AI... (Press Ctrl+K to search prompts)"
                    className="max-h-[200px] min-h-[56px] w-full resize-none border-0 bg-transparent py-4 pl-4 pr-24 text-sm text-foreground placeholder:text-gray-500 focus:ring-0 sm:text-base leading-relaxed"
                    rows={1}
                    disabled={isLoading}
                />

                <div className="absolute bottom-2 right-2 flex items-center gap-1">
                    <button
                        type="button"
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-none hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50"
                        disabled={isLoading}
                        title="Voice prompt"
                    >
                        <Icon icon="ph:microphone-light" className="h-5 w-5" />
                    </button>

                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-none transition-all",
                            input.trim() && !isLoading
                                ? "bg-primary text-background shadow-none hover:bg-primary/90"
                                : "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                        )}
                    >
                        <Icon icon="ph:paper-plane-right-light" className="h-4 w-4 ml-0.5" />
                    </button>
                </div>
            </form>
            <div className="mt-2 text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    AI can make mistakes. Check important info.
                </p>
            </div>
        </div>
    );
}
