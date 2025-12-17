import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import clsx from 'clsx';

export function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-lg" }) {
    // Close on Escape
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className={clsx(
                    "w-full bg-surface border border-subtle rounded-xl shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200",
                    maxWidth
                )}
            >
                <div className="flex items-center justify-between p-6 border-b border-subtle">
                    <h2 className="text-xl font-semibold text-text-main tracking-tight">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-text-muted hover:text-text-main hover:bg-white/5 rounded-md transition"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto custom-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    );
}
