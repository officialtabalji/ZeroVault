import React from 'react';
import * as Storage from '../utils/storage';
import { Download, Upload, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';
import { PrimaryButton, DangerButton, SecondaryButton } from '../components/Buttons';

export default function SettingsView() {
    const handleExport = () => {
        if (!window.confirm("Export encrypted vault? Keep this file safe.")) return;
        Storage.loadVaultArtifact().then(artifact => {
            const blob = new Blob([JSON.stringify(artifact, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `zerovault-backup-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
        });
    };

    const handleImport = async () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;
            try {
                const text = await file.text();
                const artifact = JSON.parse(text);
                if (!artifact.data || !artifact.iv || !artifact.salt) throw new Error("Invalid vault file");

                if (window.confirm("This will overwrite your current vault. Are you sure?")) {
                    await Storage.saveVaultArtifact(artifact);
                    alert("Import successful. Please reload.");
                    window.location.reload();
                }
            } catch (err) {
                alert("Import failed: " + err.message);
            }
        };
        input.click();
    };

    const handleWipe = async () => {
        if (window.confirm("WARNING: This will delete your vault from this browser. Continue?")) {
            await Storage.clearVaultStorage();
            window.location.reload();
        }
    }

    return (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
            <div>
                <h2 className="text-2xl font-bold text-text-main">Settings</h2>
                <p className="text-text-muted">Manage your data and security preferences.</p>
            </div>

            <div className="glass-card p-6 rounded-xl space-y-6">
                <h3 className="text-lg font-semibold text-text-main flex items-center gap-2">
                    <Download size={20} className="text-primary" />
                    Data Management
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SecondaryButton onClick={handleExport} className="justify-center border border-subtle">
                        Export Vault (JSON)
                    </SecondaryButton>
                    <SecondaryButton onClick={handleImport} className="justify-center border border-subtle">
                        Import Vault
                    </SecondaryButton>
                </div>
                <p className="text-xs text-text-muted">
                    Exports are encrypted with your master password. You can import them on another device.
                </p>
            </div>

            <div className="glass-card p-6 rounded-xl space-y-6 border-danger/20">
                <h3 className="text-lg font-semibold text-danger flex items-center gap-2">
                    <AlertTriangle size={20} />
                    Danger Zone
                </h3>

                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-text-main font-medium">Delete Vault</p>
                        <p className="text-sm text-text-muted">Permanently remove local data.</p>
                    </div>
                    <DangerButton onClick={handleWipe} className="py-2 px-4 text-sm">
                        Delete
                    </DangerButton>
                </div>
            </div>

            <div className="flex items-center justify-center p-8 opacity-50">
                <div className="flex items-center gap-2 text-text-muted">
                    <CheckCircle size={16} />
                    <span className="text-sm">ZeroVault v0.1.0 • Secure & Offline</span>
                </div>
            </div>
        </div>
    );
}
