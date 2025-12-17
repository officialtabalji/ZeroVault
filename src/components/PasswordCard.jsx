import React, { useState } from 'react';
import { Copy, Eye, EyeOff, MoreVertical, ExternalLink } from 'lucide-react';
import clsx from 'clsx';

import { motion, AnimatePresence } from 'framer-motion';

export function PasswordCard({ entry, onEdit, onCopy }) {
    const [showPass, setShowPass] = useState(false);
    const [copied, setCopied] = useState(false);

    // Auto-hide after 10s
    const togglePass = () => {
        if (!showPass) {
            setShowPass(true);
            setTimeout(() => setShowPass(false), 10000);
        } else {
            setShowPass(false);
        }
    };

    const handleCopy = () => {
        onCopy(entry.password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="glass-card rounded-xl p-5 group relative">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-main font-bold text-lg select-none">
                        {entry.site.substring(0, 1).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-text-main truncate pr-2">{entry.site}</h3>
                        <p className="text-sm text-text-muted truncate">{entry.username}</p>
                    </div>
                </div>
                <button
                    onClick={() => onEdit(entry)}
                    className="p-2 -mr-2 -mt-2 text-text-muted hover:text-text-main rounded-full hover:bg-white/5 transition opacity-0 group-hover:opacity-100"
                >
                    <MoreVertical size={18} />
                </button>
            </div>

            <div className="bg-background/50 rounded-lg p-3 flex items-center justify-between border border-subtle mb-3 relative">
                <code className={clsx("text-sm font-mono truncate mr-2", showPass ? "text-primary" : "text-text-muted")}>
                    {showPass ? entry.password : '••••••••••••••••'}
                </code>

                <AnimatePresence>
                    {copied && (
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute right-24 text-primary text-xs font-bold bg-surface/90 px-2 py-1 rounded shadow-lg border border-primary/20 pointer-events-none"
                        >
                            Copied!
                        </motion.span>
                    )}
                </AnimatePresence>

                <div className="flex items-center gap-1">
                    <button
                        onClick={togglePass}
                        className="p-1.5 text-text-muted hover:text-text-main rounded transition"
                        title={showPass ? "Hide" : "Reveal (10s)"}
                    >
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <button
                        onClick={handleCopy}
                        className="p-1.5 text-text-muted hover:text-text-main rounded transition hover:bg-white/10"
                        title="Copy Password"
                    >
                        <Copy size={16} />
                    </button>
                </div>
            </div>

            {showPass && (
                <div className="absolute top-full left-0 right-0 -mt-2 text-center">
                    <span className="text-[10px] text-primary bg-surface/90 border border-primary/20 px-2 py-0.5 rounded-full shadow-lg">Visible for 10s</span>
                </div>
            )}
        </div>
    );
}
