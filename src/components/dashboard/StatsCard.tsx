import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { LucideIcon } from 'lucide-react';
import { cn } from '../ui/Button';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    className?: string;
    iconColorClass?: string;
}

export function StatsCard({ title, value, icon: Icon, trend, className, iconColorClass = "text-primary dark:text-primary" }: StatsCardProps) {
    return (
        <Card className={cn("overflow-hidden transition-all hover:shadow-md", className)}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                        <p className="text-3xl font-bold text-foreground">{value}</p>
                        {trend && (
                            <p className={cn("text-sm font-medium", trend.isPositive ? "text-emerald-500" : "text-red-500")}>
                                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}% <span className="text-gray-500 dark:text-gray-400 font-normal">from last month</span>
                            </p>
                        )}
                    </div>
                    <div className={cn("p-3 rounded-full bg-primary/10 dark:bg-primary/20", iconColorClass)}>
                        <Icon className="h-6 w-6" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
