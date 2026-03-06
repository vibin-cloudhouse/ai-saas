"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@iconify/react';
import { cn } from '../ui/Button';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: "ph:squares-four-light" },
    { name: 'AI Chat', href: '/chat', icon: "ph:chat-teardrop-light" },
    { name: 'Generator', href: '/generator', icon: "ph:file-dashed-light" },
    { name: 'History', href: '/history', icon: "ph:clock-counter-clockwise-light" },
    { name: 'Prompts', href: '/prompts', icon: "ph:bookmark-simple-light" },
    { name: 'Settings', href: '/settings', icon: "ph:gear-light" },
];

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();

    return (
        <div className={cn("flex h-full w-64 flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-card transition-colors", className)}>
            {/* App Logo/Name */}
            <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-200 dark:border-gray-800">
                <Link href="/" className="flex items-center gap-2 outline-none">
                    <div className="flex h-8 w-8 items-center justify-center rounded-none bg-primary text-background">
                        <Icon icon="ph:sparkle-light" className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold text-foreground">
                        AI Workspace
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto w-full">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center gap-3 rounded-none px-3 py-2.5 text-sm font-medium border-l-2 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                                isActive
                                    ? "bg-gray-100 dark:bg-gray-800 text-foreground border-primary"
                                    : "text-gray-600 dark:text-gray-400 border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-foreground dark:hover:text-foreground"
                            )}
                        >
                            <Icon
                                icon={item.icon}
                                className={cn(
                                    "h-5 w-5 shrink-0 transition-colors",
                                    isActive ? "text-foreground" : "text-gray-400 group-hover:text-foreground dark:group-hover:text-foreground"
                                )}
                                aria-hidden="true"
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* User / Plan Info */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3 rounded-none p-3 bg-gray-100 dark:bg-gray-800/50">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-primary text-background font-bold">
                        U
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                        <span className="truncate text-sm font-medium text-foreground">User</span>
                        <span className="truncate text-xs text-gray-500 dark:text-gray-400">Pro Plan</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
