"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@iconify/react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '@/redux/slices/themeSlice';
import { clearHistory } from '@/redux/slices/historySlice';
import { RootState } from '@/redux/store';

export default function SettingsPage() {
    const dispatch = useDispatch();
    const darkMode = useSelector((state: RootState) => state.theme.darkMode);
    const historyCount = useSelector((state: RootState) => state.history.prompts.length);

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Manage your account settings and preferences.</p>
                </div>

                <Card>
                    <CardHeader className="border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-2">
                            <Icon icon="ph:user-light" className="h-5 w-5 text-primary" />
                            <CardTitle>Account Details</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-foreground">Email Address</p>
                                <p className="text-sm text-gray-500">user@example.com</p>
                            </div>
                            <Button variant="outline" size="sm">Change</Button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-foreground">Current Plan</p>
                                <p className="text-sm text-gray-500">Pro Plan (Active)</p>
                            </div>
                            <Button variant="outline" size="sm">Manage Subscriptions</Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-2">
                            <Icon icon="ph:gear-light" className="h-5 w-5 text-indigo-500" />
                            <CardTitle>Preferences</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-foreground">Dark Mode</p>
                                <p className="text-sm text-gray-500">Toggle dark mode interface.</p>
                            </div>
                            <button
                                className={`relative inline-flex h-6 w-11 items-center rounded-none transition-colors ${darkMode ? 'bg-primary' : 'bg-gray-300'}`}
                                onClick={() => dispatch(toggleTheme())}
                            >
                                <span className={`inline-block h-4 w-4 transform rounded-none bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-foreground">AI Response Length</p>
                                <p className="text-sm text-gray-500">Default length for quick chats.</p>
                            </div>
                            <select className="bg-transparent border border-gray-300 dark:border-gray-700 rounded-md py-1.5 pl-3 pr-8 text-sm focus:ring-2 focus:ring-primary outline-none">
                                <option>Concise</option>
                                <option selected>Balanced</option>
                                <option>Detailed</option>
                            </select>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-red-100 dark:border-red-900/30">
                    <CardHeader className="border-b border-red-50 dark:border-red-900/20 bg-red-50/50 dark:bg-red-900/10">
                        <div className="flex items-center gap-2">
                            <Icon icon="ph:shield-light" className="h-5 w-5 text-red-500" />
                            <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-foreground">Clear Prompt History</p>
                                <p className="text-sm text-gray-500">Delete all your past {historyCount} prompts and AI responses.</p>
                            </div>
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={() => {
                                    if (confirm('Are you sure you want to delete all history? This cannot be undone.')) {
                                        dispatch(clearHistory());
                                    }
                                }}
                                disabled={historyCount === 0}
                            >
                                <Icon icon="ph:trash-light" className="h-4 w-4 mr-2" />
                                Clear Data
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
