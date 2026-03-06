import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { Icon } from '@iconify/react';
import { Button } from '../ui/Button';
import ReactMarkdown from 'react-markdown';

interface AIResponseCardProps {
    content: string;
    onCopy?: () => void;
    onSave?: () => void;
    onRegenerate?: () => void;
}

export function AIResponseCard({ content, onCopy, onSave, onRegenerate }: AIResponseCardProps) {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        if (onCopy) onCopy();
    };

    return (
        <Card className="w-full relative group">
            <CardContent className="p-6">
                <div className="prose dark:prose-invert max-w-none text-sm md:text-base text-gray-800 dark:text-gray-200">
                    <ReactMarkdown>{content}</ReactMarkdown>
                </div>
            </CardContent>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-2 px-6 pb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                {onRegenerate && (
                    <Button variant="ghost" size="sm" onClick={onRegenerate} className="h-8 text-xs gap-1.5 text-gray-500 hover:text-foreground">
                        <Icon icon="ph:arrow-counter-clockwise-light" className="h-3.5 w-3.5" /> Regenerate
                    </Button>
                )}
                {onSave && (
                    <Button variant="ghost" size="sm" onClick={onSave} className="h-8 text-xs gap-1.5 text-gray-500 hover:text-foreground">
                        <Icon icon="ph:floppy-disk-light" className="h-3.5 w-3.5" /> Save
                    </Button>
                )}
                <Button variant="ghost" size="sm" onClick={handleCopy} className="h-8 text-xs gap-1.5 text-gray-500 hover:text-foreground">
                    {copied ? <Icon icon="ph:check-light" className="h-3.5 w-3.5 text-emerald-500" /> : <Icon icon="ph:copy-light" className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                </Button>
            </div>
        </Card>
    );
}
