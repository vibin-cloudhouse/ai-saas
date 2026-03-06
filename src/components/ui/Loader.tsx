import React from 'react';
import { Icon } from '@iconify/react';
import { cn } from './Button';

interface LoaderProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    text?: string;
    fullScreen?: boolean;
}

export function Loader({ size = 'md', className, text, fullScreen }: LoaderProps) {
    const sizes = {
        sm: 'h-4 w-4',
        md: 'h-8 w-8',
        lg: 'h-12 w-12',
        xl: 'h-16 w-16',
    };

    const loaderContent = (
        <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
            <Icon icon="ph:spinner-gap-bold" className={cn("animate-spin text-primary", sizes[size])} />
            {text && <p className="text-sm font-medium text-gray-500 dark:text-gray-400 animate-pulse">{text}</p>}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
                {loaderContent}
            </div>
        );
    }

    return loaderContent;
}

export function TypingLoader() {
    return (
        <div className="flex items-center space-x-1 p-4 bg-gray-100 dark:bg-gray-800 rounded-none w-fit max-w-[100px]">
            <div className="w-2 h-2 rounded-none bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 rounded-none bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-none bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    );
}
