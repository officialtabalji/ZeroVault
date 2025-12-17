import React, { useState, useMemo } from 'react';
import { useVault } from '../contexts/VaultContext';
import { SidebarNav } from '../components/SidebarNav';
import { PasswordCard } from '../components/PasswordCard';
import { PrimaryButton } from '../components/Buttons';
import { SecureInput, TextInput } from '../components/Inputs';
import { Modal } from '../components/Modal';
import SettingsView from './SettingsView';
import { Plus, Search, Menu, X, Shield } from 'lucide-react';

function EntryForm({ initialData, onSave, onDelete, onClose }) {
    const [formData, setFormData] = useState(
        initialData || { site: '', username: '', password: '', notes: '' }
    );
    const [strength, setStrength] = useState(0);

    // Simple strength estimator
    React.useEffect(() => {
        const p = formData.password;
        let s = 0;
        if (p.length > 8) s++;
        if (p.length > 12) s++;
        if (/[A-Z]/.test(p)) s++;
        if (/[0-9]/.test(p)) s++;
        if (/[^A-Za-z0-9]/.test(p)) s++;
        setStrength(Math.min(s, 4));
    }, [formData.password]);

    const generatePassword = () => {
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
        let pass = "";
        for (let i = 0; i < 16; i++) {
            pass += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setFormData(d => ({ ...d, password: pass }));
    };

    return (
        <form onSubmit={e => { e.preventDefault(); onSave(formData); }} className="space-y-4">
            <TextInput
                label="Website"
                placeholder="google.com"
                value={formData.site}
                onChange={e => setFormData({ ...formData, site: e.target.value })}
                required
                autoFocus
            />
            <div className="grid grid-cols-2 gap-4">
                <TextInput
                    label="Username"
                    placeholder="user@email.com"
                    value={formData.username}
                    onChange={e => setFormData({ ...formData, username: e.target.value })}
                    required
                />
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-text-muted">Password</label>
                    <div className="flex gap-2">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                className="w-full input-base font-mono text-sm"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                        <button
                            type="button"
                            onClick={generatePassword}
                            className="bg-surface border border-subtle px-3 rounded-lg text-xs font-medium text-highlight hover:bg-surface-hover transition"
                        >
                            Gen
                        </button>
                    </div>
                    {/* Strength Meter */}
                    <div className="flex gap-1 h-1 mt-2">
                        {[0, 1, 2, 3, 4].map(i => (
                            <div key={i} className={`h-full flex-1 rounded-full transition-colors ${i < strength ? (strength > 2 ? 'bg-primary' : 'bg-yellow-500') : 'bg-surface-hover'}`} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-1.5">
                <label className="block text-sm font-medium text-text-muted">Notes</label>
                <textarea
                    className="w-full input-base h-24 resize-none"
                    value={formData.notes || ''}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Security questions, PINs, etc."
                />
            </div>

            <div className="pt-4 flex gap-3">
                {initialData && (
                    <button
                        type="button"
                        onClick={() => {
                            if (window.confirm("Delete this entry?")) onDelete(initialData.id);
                        }}
                        className="px-4 py-2 text-danger hover:bg-danger/10 rounded-lg transition text-sm font-medium"
                    >
                        Delete
                    </button>
                )}
                <div className="flex-1"></div>
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-text-muted hover:text-text-main transition"
                >
                    Cancel
                </button>
                <PrimaryButton type="submit">
                    Save Entry
                </PrimaryButton>
            </div>
        </form>
    );
}

import { motion } from 'framer-motion';

export default function DashboardView() {
    const { vaultData, lockVault, saveEntry, deleteEntry } = useVault();
    const [activeTab, setActiveTab] = useState('passwords');
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEntry, setEditingEntry] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const filteredEntries = useMemo(() => {
        if (!vaultData?.entries) return [];
        if (activeTab !== 'passwords') return [];
        const term = searchTerm.toLowerCase();
        return vaultData.entries.filter(e =>
            e.site.toLowerCase().includes(term) ||
            e.username.toLowerCase().includes(term)
        ).sort((a, b) => a.site.localeCompare(b.site));
    }, [vaultData, searchTerm, activeTab]);

    const handleSave = async (data) => {
        try {
            await saveEntry(data);
            setIsModalOpen(false);
            setEditingEntry(null);
        } catch (err) { alert(err.message); }
    };

    const handleDelete = async (id) => {
        try {
            await deleteEntry(id);
            setIsModalOpen(false);
            setEditingEntry(null);
        } catch (err) { alert(err.message); }
    }

    const handleCopy = async (txt) => {
        await navigator.clipboard.writeText(txt);
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-h-screen bg-background flex text-text-main font-sans"
        >
            {/* Sidebar for Desktop */}
            <SidebarNav
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onLock={lockVault}
            />

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full bg-surface/90 backdrop-blur border-b border-subtle z-20 px-4 h-16 flex items-center justify-between">
                <div className="font-bold text-lg flex items-center gap-2">
                    <Shield className="text-primary" size={20} /> ZeroVault
                </div>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed inset-0 z-10 bg-background pt-20 px-4 space-y-4">
                    <button
                        onClick={() => { setActiveTab('passwords'); setMobileMenuOpen(false); }}
                        className="w-full text-left p-4 rounded-lg bg-surface border border-subtle mb-2"
                    >
                        Passwords
                    </button>
                    <button
                        onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }}
                        className="w-full text-left p-4 rounded-lg bg-surface border border-subtle"
                    >
                        Settings
                    </button>
                    <button
                        onClick={lockVault}
                        className="w-full text-left p-4 rounded-lg bg-danger/10 text-danger border border-danger/20 mt-4"
                    >
                        Lock Vault
                    </button>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto h-full flex flex-col">

                    {activeTab === 'passwords' && (
                        <>
                            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-between items-start sm:items-center">
                                <div>
                                    <h2 className="text-2xl font-bold text-text-main">Your Vault</h2>
                                    <p className="text-text-muted">{vaultData?.entries.length || 0} secure entries</p>
                                </div>
                                <PrimaryButton
                                    onClick={() => { setEditingEntry(null); setIsModalOpen(true); }}
                                    icon={Plus}
                                >
                                    Add New
                                </PrimaryButton>
                            </div>

                            <div className="relative mb-6">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search your passwords..."
                                    className="w-full input-base pl-10 bg-surface/50 border-transparent focus:bg-surface"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                />
                            </div>

                            {filteredEntries.length === 0 ? (
                                <div className="flex-1 flex flex-col items-center justify-center opacity-30 pb-20">
                                    <Search size={48} className="mb-4" />
                                    <p className="text-lg">No passwords found</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-10">
                                    {filteredEntries.map(entry => (
                                        <PasswordCard
                                            key={entry.id}
                                            entry={entry}
                                            onEdit={(e) => {
                                                setEditingEntry(e);
                                                setIsModalOpen(true);
                                            }}
                                            onCopy={handleCopy}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {activeTab === 'settings' && <SettingsView />}

                </div>
            </main>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingEntry ? "Edit Password" : "New Password"}
            >
                <EntryForm
                    initialData={editingEntry}
                    onSave={handleSave}
                    onDelete={handleDelete}
                    onClose={() => setIsModalOpen(false)}
                />
            </Modal>
        </motion.div>
    );
}
