"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { deleteSavedPrompt, SavedPrompt } from '@/redux/slices/promptSlice';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@iconify/react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { addSavedPrompt } from '@/redux/slices/promptSlice';

export default function PromptsPage() {
    const savedPrompts = useSelector((state: RootState) => state.prompts.savedPrompts);
    const dispatch = useDispatch();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newContent, setNewContent] = useState('');
    const [newCategory, setNewCategory] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopy = (id: string, text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleCreatePrompt = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTitle.trim() || !newContent.trim()) return;

        dispatch(addSavedPrompt({
            id: crypto.randomUUID(),
            title: newTitle,
            content: newContent,
            category: newCategory || 'General'
        }));

        setIsModalOpen(false);
        setNewTitle('');
        setNewContent('');
        setNewCategory('');
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Saved Prompts</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1 pl-1">Manage your library of reusable prompts.</p>
                    </div>

                    <Button onClick={() => setIsModalOpen(true)} className="shrink-0 bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20">
                        <Icon icon="ph:plus-light" className="h-4 w-4 mr-2" />
                        New Prompt
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 flex-1 pb-10">
                    {savedPrompts.map((prompt: SavedPrompt) => (
                        <Card key={prompt.id} className="flex flex-col group overflow-hidden border-gray-200 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 transition-colors shadow-sm hover:shadow-md">
                            <CardHeader className="pb-4 pt-5 px-5 bg-gradient-to-b from-gray-50 to-white dark:from-card/50 dark:to-card border-b border-gray-100 dark:border-gray-800/50">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase mb-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                                            {prompt.category}
                                        </span>
                                        <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">{prompt.title}</CardTitle>
                                    </div>
                                    <div className="p-2 bg-primary/10 rounded-none text-primary opacity-50 group-hover:opacity-100 transition-opacity">
                                        <Icon icon="ph:bookmark-simple-light" className="h-5 w-5" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-5 flex-1 flex flex-col">
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex-1 line-clamp-4 leading-relaxed bg-gray-50 dark:bg-gray-800/30 p-3 rounded-lg border border-gray-100 dark:border-gray-800/50">
                                    {prompt.content}
                                </p>
                                <div className="flex items-center gap-2 pt-2 border-t border-dashed border-gray-200 dark:border-gray-800">
                                    <Button
                                        variant="outline"
                                        className="flex-1 border-gray-200 dark:border-gray-700 hover:bg-primary hover:text-white hover:border-primary transition-colors"
                                        onClick={() => handleCopy(prompt.id, prompt.content)}
                                    >
                                        {copiedId === prompt.id ? <Icon icon="ph:check-light" className="h-4 w-4 mr-2" /> : <Icon icon="ph:copy-light" className="h-4 w-4 mr-2" />}
                                        {copiedId === prompt.id ? 'Copied' : 'Copy'}
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="shrink-0 group-hover:text-red-500 hover:bg-red-50 tracking-white dark:hover:bg-red-950/30"
                                        onClick={() => dispatch(deleteSavedPrompt(prompt.id))}
                                    >
                                        <Icon icon="ph:trash-light" className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Prompt">
                <form onSubmit={handleCreatePrompt} className="space-y-4">
                    <Input
                        label="Title"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="e.g. Email Outreach Template"
                        required
                    />
                    <Input
                        label="Category"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="e.g. Marketing"
                    />
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Content</label>
                        <textarea
                            className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px] resize-y"
                            value={newContent}
                            onChange={(e) => setNewContent(e.target.value)}
                            placeholder="Enter your prompt content here. Use [brackets] for variables."
                            required
                        />
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Save Prompt</Button>
                    </div>
                </form>
            </Modal>
        </DashboardLayout>
    );
}
