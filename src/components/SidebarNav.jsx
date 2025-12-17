import React from 'react';
import { Shield, Key, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

export function SidebarNav({ activeTab, onTabChange, onLock }) {
    const navItems = [
        { id: 'passwords', icon: Key, label: 'Passwords' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <aside className="w-64 bg-surface border-r border-subtle flex flex-col hidden md:flex h-full">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center shadow-glow text-white">
                    <Shield size={20} fill="currentColor" />
                </div>
                <div>
                    <h1 className="font-bold text-lg text-text-main tracking-tight">ZeroVault</h1>
                    <p className="text-xs text-primary font-medium">Zero Knowledge</p>
                </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={clsx(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200",
                            activeTab === item.id
                                ? "bg-primary/10 text-primary"
                                : "text-text-muted hover:text-text-main hover:bg-white/5"
                        )}
                    >
                        <item.icon size={20} />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-subtle">
                <button
                    onClick={onLock}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-muted hover:text-danger hover:bg-danger/5 transition-colors"
                >
                    <LogOut size={20} />
                    Lock Vault
                </button>
            </div>
        </aside>
    );
}
