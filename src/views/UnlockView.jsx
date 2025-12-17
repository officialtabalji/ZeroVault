import React, { useState } from 'react';
import { useVault } from '../contexts/VaultContext';
import { Lock, AlertTriangle } from 'lucide-react';
import { SecureInput } from '../components/Inputs';
import { PrimaryButton, DangerButton } from '../components/Buttons';
import { Modal } from '../components/Modal';
import { motion, AnimatePresence } from 'framer-motion';

export default function UnlockView() {
    const { unlockVault, destroyVault, error, isLoading } = useVault();
    const [password, setPassword] = useState('');
    const [showResetModal, setShowResetModal] = useState(false);

    const [isShaking, setIsShaking] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await unlockVault(password);
        } catch {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
            setPassword('');
        }
    };

    const handleReset = async () => {
        await destroyVault();
        setShowResetModal(false);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background blobs */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    x: isShaking ? [0, -10, 10, -10, 10, 0] : 0,
                    borderColor: isShaking ? "rgba(239, 68, 68, 0.5)" : "rgba(255, 255, 255, 0.1)"
                }}
                exit={{
                    scale: 1.05,
                    opacity: 0,
                    borderColor: "#10B981",
                    boxShadow: "0 0 30px rgba(16, 185, 129, 0.3)",
                    transition: { duration: 0.3 }
                }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
                className="w-full max-w-sm glass-panel rounded-2xl p-8 relative z-10"
            >
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
                        className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface-hover border border-white/10 mb-4 shadow-lg"
                    >
                        <Lock className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h1 className="text-2xl font-bold text-text-main tracking-tight">Unlock Vault</h1>
                    <p className="text-sm text-text-muted mt-2">Enter your master password</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <SecureInput
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Master Password"
                        autoFocus
                    />

                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="p-3 bg-danger/10 border border-danger/20 rounded-lg text-danger text-sm text-center">
                                    {error}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <PrimaryButton type="submit" isLoading={isLoading} className="w-full">
                        Unlock
                    </PrimaryButton>
                </form>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => setShowResetModal(true)}
                        className="text-xs text-text-muted hover:text-danger transition duration-200"
                    >
                        Forgot Password?
                    </button>
                </div>
            </motion.div>

            <Modal
                isOpen={showResetModal}
                onClose={() => setShowResetModal(false)}
                title="Reset Vault?"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-danger/10 border border-danger/20 rounded-lg text-danger">
                        <AlertTriangle size={24} />
                        <p className="text-sm font-medium">This cannot be undone.</p>
                    </div>
                    <p className="text-text-muted">
                        Resetting the vault will permanently delete all your stored passwords using a cryptographic wipe. You will start fresh.
                    </p>
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => setShowResetModal(false)}
                            className="flex-1 px-4 py-2 rounded-lg border border-white/10 text-text-main hover:bg-surface-hover transition"
                        >
                            Cancel
                        </button>
                        <DangerButton
                            onClick={handleReset}
                            className="flex-1"
                        >
                            Delete Everything
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
