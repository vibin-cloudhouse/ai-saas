import React, { Fragment } from 'react';
import { cn } from './Button';
import { Icon } from '@iconify/react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    className?: string;
    hideHeader?: boolean;
}

export function Modal({ isOpen, onClose, title, children, className, hideHeader = false }: ModalProps) {
    // Prevent body scroll when modal is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
        }

        return () => {
            window.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <Fragment>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 isolate">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
                            className={cn(
                                "relative w-full max-w-lg overflow-hidden rounded-none border border-gray-200 dark:border-gray-800 bg-card shadow-none",
                                className
                            )}
                        >
                            {/* Header */}
                            {!hideHeader && (
                                <div className="flex items-center justify-between mb-4">
                                    {title && <h2 className="text-xl font-semibold text-foreground">{title}</h2>}
                                    <button
                                        onClick={onClose}
                                        className="rounded-none p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                    >
                                        <Icon icon="ph:x-light" className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                                    </button>
                                </div>
                            )}

                            {/* Content */}
                            <div className="text-foreground">
                                {children}
                            </div>
                        </motion.div>
                    </div>
                </Fragment>
            )}
        </AnimatePresence>
    );
}
