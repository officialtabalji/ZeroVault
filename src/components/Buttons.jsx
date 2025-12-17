import React from 'react';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function PrimaryButton({ children, onClick, type = "button", className, isLoading, disabled, icon: Icon }) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type={type}
            onClick={onClick}
            disabled={disabled || isLoading}
            className={clsx(
                "relative flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-glow",
                "bg-primary hover:bg-primary-hover text-white disabled:opacity-50 disabled:cursor-not-allowed",
                "focus:ring-2 focus:ring-primary/50 focus:outline-none",
                className
            )}
        >
            {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : Icon && <Icon className="w-5 h-5" />}
            {children}
        </motion.button>
    );
}

export function DangerButton({ children, onClick, type = "button", className, isLoading, disabled, icon: Icon }) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type={type}
            onClick={onClick}
            disabled={disabled || isLoading}
            className={clsx(
                "flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200",
                "bg-danger/10 text-danger hover:bg-danger hover:text-white border border-danger/20",
                "focus:ring-2 focus:ring-danger/50 focus:outline-none",
                className
            )}
        >
            {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : Icon && <Icon className="w-5 h-5" />}
            {children}
        </motion.button>
    );
}

export function SecondaryButton({ children, onClick, type = "button", className }) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type={type}
            onClick={onClick}
            className={clsx(
                "px-6 py-3 rounded-lg font-medium transition-colors text-text-muted hover:text-text-main hover:bg-surface-hover",
                className
            )}
        >
            {children}
        </motion.button>
    )
}
