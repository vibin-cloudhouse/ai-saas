"use client";

import React from 'react';
import { Icon } from '@iconify/react';
import { Button } from '../ui/Button';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { toggleTheme } from '@/redux/slices/themeSlice';

export function Header({ setSidebarOpen }: { setSidebarOpen?: (open: boolean) => void }) {
    const dispatch = useDispatch();
    const darkMode = useSelector((state: RootState) => state.theme.darkMode);

    return (
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-card/80 px-4 sm:px-6 backdrop-blur-md transition-colors">
            <div className="flex items-center">
                {setSidebarOpen && (
                    <button
                        type="button"
                        className="md:hidden -m-2.5 p-2.5 text-gray-700 dark:text-gray-300 outline-none"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <span className="sr-only">Open sidebar</span>
                        <Icon icon="ph:list-light" className="h-6 w-6" aria-hidden="true" />
                    </button>
                )}
            </div>

            <div className="flex items-center gap-x-4">
                {/* Notifications */}
                <button
                    type="button"
                    className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 relative outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-none transition-colors"
                >
                    <span className="sr-only">View notifications</span>
                    <Icon icon="ph:bell-light" className="h-5 w-5" aria-hidden="true" />
                    {/* Notification badge */}
                    <span className="absolute top-2 right-2.5 h-2 w-2 rounded-none bg-red-500 transform translate-x-1/2 -translate-y-1/2"></span>
                </button>

                <div className="h-6 w-px bg-gray-200 dark:bg-gray-800" aria-hidden="true" />

                {/* Theme Toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => dispatch(toggleTheme())}
                    className="rounded-none"
                >
                    {darkMode ? <Icon icon="ph:sun-light" className="h-5 w-5" /> : <Icon icon="ph:moon-light" className="h-5 w-5" />}
                </Button>
            </div>
        </header>
    );
}
