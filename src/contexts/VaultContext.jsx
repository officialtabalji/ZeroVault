import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as Crypto from '../utils/crypto';
import * as Storage from '../utils/storage';

const VaultContext = createContext(null);

export const useVault = () => useContext(VaultContext);

export function VaultProvider({ children }) {
    const [hasVault, setHasVault] = useState(false); // Does a vault exist on disk?
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [vaultData, setVaultData] = useState(null); // The decrypted vault content
    const [masterKey, setMasterKey] = useState(null); // The raw CryptoKey (in memory only)
    const [dbArtifact, setDbArtifact] = useState(null); // The encrypted artifact from DB
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initialize: Check if vault exists
    useEffect(() => {
        const checkStorage = async () => {
            try {
                const artifact = await Storage.loadVaultArtifact();
                if (artifact) {
                    setHasVault(true);
                    setDbArtifact(artifact);
                } else {
                    setHasVault(false);
                }
            } catch (err) {
                console.error("Failed to load vault artifact:", err);
                setError("Storage error");
            } finally {
                setIsLoading(false);
            }
        };
        checkStorage();
    }, []);

    // auto-lock timer could go here (reset on activity) but omitting for strict MVP simplicity first.
    // We can add a simple inactivity listener later if time permits.

    /**
     * Creates a new vault with the given master password.
     * Irreversibly overwrites any existing vault.
     */
    const createVault = async (password) => {
        setIsLoading(true);
        try {
            const salt = Crypto.generateSalt();
            const key = await Crypto.deriveKey(password, salt);

            const newVaultData = {
                createdAt: Date.now(),
                updatedAt: Date.now(),
                entries: [],
                version: 1
            };

            const { ciphertext, iv } = await Crypto.encryptVault(newVaultData, key);

            const artifact = {
                id: 'default',
                data: ciphertext,
                iv: iv,
                salt: salt,
                version: 1
            };

            await Storage.saveVaultArtifact(artifact);

            // Set state to unlocked
            setHasVault(true);
            setDbArtifact(artifact);
            setMasterKey(key);
            setVaultData(newVaultData);
            setIsUnlocked(true);
            setError(null);
        } catch (err) {
            console.error("Create vault failed:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Unlocks the existing vault
     */
    const unlockVault = async (password) => {
        if (!dbArtifact) return;
        setIsLoading(true);
        setError(null);
        try {
            const { salt, iv, data } = dbArtifact;
            // Derive key using the stored salt
            const key = await Crypto.deriveKey(password, salt);

            // Attempt decryption
            const decrypted = await Crypto.decryptVault(data, iv, key);

            // If successful:
            setMasterKey(key);
            setVaultData(decrypted);
            setIsUnlocked(true);
        } catch (err) {
            console.error("Unlock failed:", err);
            setError("Incorrect password or corrupted data");
            throw err; // Propagate to UI
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Locks the vault (clears memory)
     */
    const lockVault = useCallback(() => {
        setMasterKey(null);
        setVaultData(null);
        setIsUnlocked(false);
    }, []);

    /**
     * Adds or updates a password entry
     */
    const saveEntry = async (entry) => {
        if (!isUnlocked || !masterKey || !vaultData) throw new Error("Vault locked");

        const updatedEntries = [...vaultData.entries];
        const existingIndex = updatedEntries.findIndex(e => e.id === entry.id);

        const now = Date.now();

        if (existingIndex >= 0) {
            updatedEntries[existingIndex] = { ...entry, updatedAt: now };
        } else {
            updatedEntries.push({ ...entry, id: uuidv4(), createdAt: now, updatedAt: now });
        }

        const newVaultData = {
            ...vaultData,
            entries: updatedEntries,
            updatedAt: now
        };

        // Encrypt and Save
        try {
            const { ciphertext, iv } = await Crypto.encryptVault(newVaultData, masterKey);

            // Use existing salt
            const newArtifact = {
                ...dbArtifact,
                data: ciphertext,
                iv: iv
                // salt remains same to avoid re-keying (key is derived from pass+salt)
            };

            await Storage.saveVaultArtifact(newArtifact);

            // Update State
            setVaultData(newVaultData);
            setDbArtifact(newArtifact);
        } catch (err) {
            console.error("Failed to save entry:", err);
            setError("Failed to save changes");
            throw err;
        }
    };

    /**
     * Deletes an entry
     */
    const deleteEntry = async (id) => {
        if (!isUnlocked || !masterKey || !vaultData) throw new Error("Vault locked");

        const updatedEntries = vaultData.entries.filter(e => e.id !== id);
        const newVaultData = {
            ...vaultData,
            entries: updatedEntries,
            updatedAt: Date.now()
        };

        // Encrypt and Save
        try {
            const { ciphertext, iv } = await Crypto.encryptVault(newVaultData, masterKey);
            const newArtifact = {
                ...dbArtifact,
                data: ciphertext,
                iv: iv
            };
            await Storage.saveVaultArtifact(newArtifact);
            setVaultData(newVaultData);
            setDbArtifact(newArtifact);
        } catch (err) {
            console.error("Failed to delete entry:", err);
            throw err;
        }
    };

    /**
     * Deletes the entire vault
     */
    const destroyVault = async () => {
        await Storage.clearVaultStorage();
        setHasVault(false);
        setDbArtifact(null);
        lockVault();
    };

    const value = {
        hasVault,
        isUnlocked,
        isLoading,
        error,
        vaultData,
        createVault,
        unlockVault,
        lockVault,
        saveEntry,
        deleteEntry,
        destroyVault
    };

    return (
        <VaultContext.Provider value={value}>
            {children}
        </VaultContext.Provider>
    );
}
