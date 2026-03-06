"use client";

import React from 'react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ActivityList } from '@/components/dashboard/ActivityList';
import { Icon } from '@iconify/react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function DashboardPage() {
    const history = useSelector((state: RootState) => state.history.prompts);
    const savedPrompts = useSelector((state: RootState) => state.prompts.savedPrompts);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome back, User! 👋</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Here's what's happening in your AI workspace today.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Prompts Used"
                    value={history.length}
                    icon={"ph:chat-teardrop-light"}
                    trend={{ value: 12, isPositive: true }}
                />
                <StatsCard
                    title="Saved Prompts"
                    value={savedPrompts.length}
                    icon={"ph:bookmark-simple-light"}
                    iconColorClass="text-foreground"
                />
                <StatsCard
                    title="Last AI Activity"
                    value={history.length > 0 ? "Today" : "Never"}
                    icon={"ph:clock-counter-clockwise-light"}
                    iconColorClass="text-foreground"
                />
                <StatsCard
                    title="AI Requests"
                    value={history.length * 2} // mock logic
                    icon={"ph:lightning-light"}
                    iconColorClass="text-foreground"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Activity List */}
                <div className="lg:col-span-2">
                    <ActivityList activities={history} />
                </div>

                {/* Quick Actions / Getting Started */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Quick Tools</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Link href="/chat" className="block w-full">
                                <Button className="w-full justify-start h-12" variant="outline">
                                    <Icon icon="ph:chat-teardrop-light" className="mr-3 h-5 w-5 text-primary" />
                                    New AI Chat
                                </Button>
                            </Link>
                            <Link href="/generator" className="block w-full">
                                <Button className="w-full justify-start h-12" variant="outline">
                                    <Icon icon="ph:lightning-light" className="mr-3 h-5 w-5 text-foreground" />
                                    Generate Content
                                </Button>
                            </Link>
                            <Link href="/prompts" className="block w-full">
                                <Button className="w-full justify-start h-12" variant="outline">
                                    <Icon icon="ph:bookmark-simple-light" className="mr-3 h-5 w-5 text-foreground" />
                                    Browse Prompts
                                </Button>
                            </Link>

                            <div className="mt-8 p-4 rounded-none bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                    <Icon icon="ph:lightning-fill" className="h-4 w-4 text-foreground" />
                                    Pro Tip
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                    Use the shortcut <kbd className="px-1.5 py-0.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-xs">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-xs">K</kbd> anywhere to quickly search through your saved prompts.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
