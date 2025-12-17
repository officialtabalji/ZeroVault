import { set, get, del } from 'idb-keyval';

// Key used in IndexedDB
const STORAGE_KEY = 'zerovault_data';

/**
 * Saves the encrypted vault artifact to IndexedDB
 * @param {Object} artifact - { id, ciphertext, iv, salt, version }
 */
export async function saveVaultArtifact(artifact) {
    await set(STORAGE_KEY, artifact);
}

/**
 * Loads the encrypted vault artifact from IndexedDB
 * @returns {Promise<Object|null>}
 */
export async function loadVaultArtifact() {
    return await get(STORAGE_KEY);
}

/**
 * Clears the vault from storage (Danger zone)
 */
export async function clearVaultStorage() {
    await del(STORAGE_KEY);
}

/**
 * Checks if a vault exists
 */
export async function hasVault() {
    const data = await loadVaultArtifact();
    return !!data;
}
