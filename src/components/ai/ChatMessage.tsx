import React from 'react';
import { Icon } from '@iconify/react';
import { cn } from '../ui/Button';
import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
    role: 'user' | 'model';
    content: string;
    isTyping?: boolean;
}

export function ChatMessage({ role, content, isTyping }: ChatMessageProps) {
    const isUser = role === 'user';
    const [copied, setCopied] = React.useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className={cn("group w-full text-foreground border-b border-gray-100 dark:border-gray-800/50 py-6", isUser ? "bg-background" : "bg-gray-50/50 dark:bg-card/50")}>
            <div className="mx-auto max-w-4xl flex gap-4 md:gap-6 px-4">
                {/* Avatar */}
                <div className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-none",
                    isUser ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white" : "bg-primary text-background"
                )}>
                    {isUser ? <Icon icon="ph:user-light" className="h-5 w-5" /> : <Icon icon="ph:sparkles-light" className="h-5 w-5" />}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2 overflow-hidden px-1">
                    <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{isUser ? 'You' : 'AI Assistant'}</span>
                        {!isUser && !isTyping && (
                            <button
                                onClick={copyToClipboard}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-gray-400 hover:text-foreground rounded"
                                title="Copy to clipboard"
                            >
                                {copied ? <Icon icon="ph:check-light" className="h-4 w-4 text-emerald-500" /> : <Icon icon="ph:copy-light" className="h-4 w-4" />}
                            </button>
                        )}
                    </div>

                    <div className={cn("text-base leading-relaxed prose dark:prose-invert max-w-none break-words", isUser ? "font-normal" : "text-gray-800 dark:text-gray-200")}>
                        {isTyping ? (
                            <div className="flex items-center space-x-1 py-2">
                                <div className="w-2 h-2 rounded-none bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 rounded-none bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 rounded-none bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        ) : (
                            isUser ? (
                                <p className="whitespace-pre-wrap">{content}</p>
                            ) : (
                                <ReactMarkdown>{content}</ReactMarkdown>
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
