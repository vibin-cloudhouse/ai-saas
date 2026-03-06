"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    MessageSquare,
    FileText,
    History,
    Bookmark,
    Settings,
    Sparkles
} from 'lucide-react';
import { cn } from '../ui/Button';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Chat', href: '/chat', icon: MessageSquare },
    { name: 'Generator', href: '/generator', icon: FileText },
    { name: 'History', href: '/history', icon: History },
    { name: 'Prompts', href: '/prompts', icon: Bookmark },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();

    return (
        <div className={cn("flex h-full w-64 flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-card transition-colors", className)}>
            {/* App Logo/Name */}
            <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-200 dark:border-gray-800">
                <Link href="/" className="flex items-center gap-2 outline-none">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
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
                                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                                isActive
                                    ? "bg-primary/10 text-primary dark:text-primary"
                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "h-5 w-5 shrink-0 transition-colors",
                                    isActive ? "text-primary dark:text-primary" : "text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300"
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
                <div className="flex items-center gap-3 rounded-lg p-3 bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold">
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
