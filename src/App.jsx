import React from 'react';
import { VaultProvider, useVault } from './contexts/VaultContext';
import SetupView from './views/SetupView';
import UnlockView from './views/UnlockView';
import DashboardView from './views/DashboardView';
import { Loader2 } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

function AppContent() {
    const { hasVault, isUnlocked, isLoading } = useVault();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <p className="text-text-muted font-medium">Securing Environment...</p>
            </div>
        );
    }

    return (
        <AnimatePresence mode="wait">
            {!hasVault && (
                <SetupView key="setup" />
            )}
            {hasVault && !isUnlocked && (
                <UnlockView key="unlock" />
            )}
            {isUnlocked && (
                <DashboardView key="dashboard" />
            )}
        </AnimatePresence>
    );
}

export default function App() {
    return (
        <VaultProvider>
            <AppContent />
        </VaultProvider>
    );
}
