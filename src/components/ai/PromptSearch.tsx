"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Modal } from '../ui/Modal';
import { Icon } from '@iconify/react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface PromptSearchProps {
    isOpen: boolean;
    onClose: () => void;
}

export function PromptSearch({ isOpen, onClose }: PromptSearchProps) {
    const savedPrompts = useSelector((state: RootState) => state.prompts.savedPrompts);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredPrompts = savedPrompts.filter(prompt =>
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        if (isOpen) {
            setSearchQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 200);
        }
    }, [isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev < filteredPrompts.length - 1 ? prev + 1 : prev));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === 'Enter' && filteredPrompts.length > 0) {
            e.preventDefault();
            handleSelect(filteredPrompts[selectedIndex].content);
        }
    };

    const handleSelect = (content: string) => {
        navigator.clipboard.writeText(content);
        onClose();
        // Option to notify user prompt was copied
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl p-0 overflow-hidden border-none shadow-2xl rounded-none" title="" hideHeader>
            <div className="flex flex-col h-[500px] max-h-[90vh] overflow-hidden">
                {/* Search Header */}
                <div className="flex items-center px-4 py-2 border-b border-gray-100 dark:border-gray-800">
                    <Icon icon="ph:magnifying-glass-light" className="h-5 w-5 text-gray-400 mr-3" />
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search through saved prompts..."
                        className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-gray-400 text-lg"
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setSelectedIndex(0);
                        }}
                        onKeyDown={handleKeyDown}
                    />
                    <div className="flex items-center gap-1 ml-4 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-none text-[10px] text-gray-500 font-mono">
                        <span className="px-1 border border-gray-300 dark:border-gray-600 rounded">ESC</span>
                        <span>to close</span>
                    </div>
                </div>

                {/* List Area */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-2 custom-scrollbar">
                    {filteredPrompts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center p-8">
                            <Icon icon="ph:file-search-light" className="h-12 w-12 text-gray-300 mb-4" />
                            <p className="text-gray-500">No prompts found matching your search.</p>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredPrompts.map((prompt, index) => (
                                <button
                                    key={prompt.id}
                                    className={`w-full text-left px-4 py-3 rounded-none transition-colors border-l-2 flex items-center justify-between group ${index === selectedIndex
                                        ? 'bg-primary/10 border-primary text-foreground'
                                        : 'bg-transparent border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/50'
                                        }`}
                                    onClick={() => handleSelect(prompt.content)}
                                    onMouseEnter={() => setSelectedIndex(index)}
                                >
                                    <div className="min-w-0 pr-4">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] uppercase tracking-wider font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded-none">
                                                {prompt.category}
                                            </span>
                                            <h4 className="font-semibold text-sm truncate">{prompt.title}</h4>
                                        </div>
                                        <p className="text-xs text-gray-500 truncate">{prompt.content}</p>
                                    </div>
                                    <div className={`shrink-0 flex items-center gap-2 ${index === selectedIndex ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                        <span className="text-[10px] font-mono text-gray-400">ENTER to copy</span>
                                        <Icon icon="ph:copy-light" className="h-4 w-4 text-primary" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-4  py-2 bg-secondary/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[11px] text-gray-400">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                            <kbd className="px-1 border ">↑↓</kbd> to navigate
                        </span>
                        <span className="flex items-center gap-1">
                            <kbd className="px-1 border ">↵</kbd> to select
                        </span>
                    </div>
                    <span>{filteredPrompts.length} prompts available</span>
                </div>
            </div>
        </Modal>
    );
}
