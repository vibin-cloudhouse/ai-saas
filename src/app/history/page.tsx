"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { deleteHistoryItem, clearHistory } from '@/redux/slices/historySlice';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@iconify/react';
import ReactMarkdown from 'react-markdown';

export default function HistoryPage() {
    const history = useSelector((state: RootState) => state.history.prompts);
    const dispatch = useDispatch();
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const filteredHistory = history.filter(item =>
        item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.response.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleCopy = (id: string, text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Prompt History</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1 pl-1">View and reuse your past AI interactions.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative w-full sm:w-64">
                            <Icon icon="ph:magnifying-glass-light" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search history..."
                                className="pl-9"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Button
                            variant="danger"
                            onClick={() => {
                                if (confirm('Are you sure you want to clear all history?')) {
                                    dispatch(clearHistory());
                                }
                            }}
                            disabled={history.length === 0}
                            className="shrink-0"
                        >
                            Clear All
                        </Button>
                    </div>
                </div>

                {filteredHistory.length === 0 ? (
                    <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed border-2 bg-transparent">
                        <div className="h-16 w-16 bg-primary/10 rounded-none flex items-center justify-center mb-4">
                            <Icon icon="ph:clock-counter-clockwise-light" className="h-8 w-8 text-primary opacity-50" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">No history found</h3>
                        <p className="text-gray-500 max-w-sm">
                            {searchQuery ? "No results match your search query." : "Your past prompts and generations will appear here."}
                        </p>
                    </Card>
                ) : (
                    <div className="grid gap-6">
                        {filteredHistory.map((item) => (
                            <Card key={item.id} className="overflow-hidden group">
                                <CardHeader className="bg-gray-50 dark:bg-card/50 border-b border-gray-100 dark:border-gray-800 pb-4 pt-4 px-6">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex gap-3">
                                            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-primary/10 text-primary">
                                                <Icon icon="ph:chat-teardrop-light" className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-foreground line-clamp-2 leading-relaxed">"{item.prompt}"</p>
                                                <p className="text-xs text-gray-500 mt-1 flex items-center">
                                                    <Icon icon="ph:clock-counter-clockwise-light" className="h-3 w-3 mr-1" />
                                                    {new Date(item.date).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" size="icon" onClick={() => handleCopy(item.id, item.response)} title="Copy Response">
                                                {copiedId === item.id ? <Icon icon="ph:check-light" className="h-4 w-4 text-emerald-500" /> : <Icon icon="ph:copy-light" className="h-4 w-4 text-gray-400" />}
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30" onClick={() => dispatch(deleteHistoryItem(item.id))} title="Delete">
                                                <Icon icon="ph:trash-light" className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="prose dark:prose-invert max-w-none text-sm text-gray-600 dark:text-gray-300 line-clamp-4 group-hover:line-clamp-none transition-all duration-300">
                                        <ReactMarkdown>{item.response}</ReactMarkdown>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
