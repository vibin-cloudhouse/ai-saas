import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { HistoryItem } from '@/redux/slices/historySlice';
import { Icon } from '@iconify/react';

// Writing a tiny helper since date-fns isn't installed
const timeAgo = (date: number) => {
    const seconds = Math.floor((new Date().getTime() - date) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
};

interface ActivityListProps {
    activities: HistoryItem[];
}

export function ActivityList({ activities }: ActivityListProps) {
    return (
        <Card className="flex flex-col h-full">
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto">
                {activities.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-6 text-gray-500">
                        <Icon icon="ph:robot-light" className="h-10 w-10 mb-2 opacity-20" />
                        <p className="text-sm">No recent activity. Start chatting or generating content to see it here.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {activities.slice(0, 5).map((activity) => (
                            <div key={activity.id} className="flex gap-4">
                                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-gray-100 dark:bg-gray-800 text-foreground">
                                    <Icon icon="ph:chat-teardrop-text-light" className="h-5 w-5" />
                                </div>
                                <div className="flex flex-col flex-1 min-w-0">
                                    <p className="text-sm font-medium text-foreground truncate">{activity.prompt}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                                        {timeAgo(activity.date)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
