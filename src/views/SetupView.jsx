import React, { useState } from 'react';
import { useVault } from '../contexts/VaultContext';
import { Shield, ArrowRight } from 'lucide-react';
import { SecureInput } from '../components/Inputs';
import { PrimaryButton } from '../components/Buttons';

import { motion } from 'framer-motion';

export default function SetupView() {
    const { createVault, error, isLoading } = useVault();
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password.length < 8) {
            alert("Password must be at least 8 characters");
            return;
        }
        if (password !== confirm) {
            alert("Passwords do not match");
            return;
        }
        createVault(password);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden"
        >
            {/* Background blobs */}
            <motion.div
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                    scale: [1, 1.2, 1],
                    x: [0, 50, 0]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"
            />
            <motion.div
                animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.3, 1],
                    y: [0, -50, 0]
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-highlight/10 rounded-full blur-3xl pointer-events-none"
            />

            <div className="w-full max-w-md glass-panel rounded-2xl p-8 md:p-10 relative z-10 animate-in zoom-in-95 duration-500">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-emerald-600 shadow-glow mb-6">
                        <Shield className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-text-main tracking-tight mb-2">Welcome to ZeroVault</h1>
                    <p className="text-text-muted">Your passwords. Zero knowledge.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <SecureInput
                        label="Master Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a strong password"
                        autoFocus
                    />

                    <SecureInput
                        label="Confirm Password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        placeholder="Repeat password"
                    />

                    {error && (
                        <div className="p-3 bg-danger/10 border border-danger/20 rounded-lg text-danger text-sm text-center animate-in fade-in">
                            {error}
                        </div>
                    )}

                    <div className="pt-2">
                        <PrimaryButton
                            type="submit"
                            isLoading={isLoading}
                            className="w-full"
                            icon={ArrowRight}
                        >
                            Create Vault
                        </PrimaryButton>
                    </div>

                    <p className="text-xs text-center text-text-muted mt-4">
                        Password is stored locally and cannot be recovered if lost.
                    </p>
                </form>
            </div>
        </motion.div>
    );
}
