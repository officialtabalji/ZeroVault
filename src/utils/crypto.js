// Basic wrapper specific for this app
// We export raw bytes for storage, not base64, to keep things simple with IDB (which handles blobs/buffers well)

const ITERATIONS = 100000;
const HASH = 'SHA-256';
const KEY_ALGO = 'AES-GCM';
const KEY_LENGTH = 256;

// Utility to convert String <-> ArrayBuffer
export const strToBuf = (str) => new TextEncoder().encode(str);
export const bufToStr = (buf) => new TextDecoder().decode(buf);

/**
 * Generates a random salt of specified byte length
 */
export function generateSalt(length = 16) {
    return window.crypto.getRandomValues(new Uint8Array(length));
}

/**
 * Generates a random IV (12 bytes for GCM)
 */
export function generateIV() {
    return window.crypto.getRandomValues(new Uint8Array(12));
}

/**
 * Derives a key from a master password and salt using PBKDF2
 * @param {string} password 
 * @param {Uint8Array} salt 
 * @returns {Promise<CryptoKey>}
 */
export async function deriveKey(password, salt) {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        enc.encode(password),
        { name: "PBKDF2" },
        false,
        ["deriveKey"]
    );

    return window.crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: salt,
            iterations: ITERATIONS,
            hash: HASH,
        },
        keyMaterial,
        { name: KEY_ALGO, length: KEY_LENGTH },
        false,
        ["encrypt", "decrypt"]
    );
}

/**
 * Encrypts data (object) using the provided key
 * @param {Object} data - The vault data object
 * @param {CryptoKey} key 
 * @returns {Promise<{ciphertext: ArrayBuffer, iv: Uint8Array}>}
 */
export async function encryptVault(data, key) {
    const iv = generateIV();
    const encodedData = strToBuf(JSON.stringify(data));

    const ciphertext = await window.crypto.subtle.encrypt(
        {
            name: KEY_ALGO,
            iv: iv,
        },
        key,
        encodedData
    );

    return { ciphertext, iv };
}

/**
 * Decrypts ciphertext using the provided key and IV
 * @param {ArrayBuffer} ciphertext 
 * @param {Uint8Array} iv 
 * @param {CryptoKey} key 
 * @returns {Promise<Object>} - The decrypted vault data
 */
export async function decryptVault(ciphertext, iv, key) {
    try {
        const decrypted = await window.crypto.subtle.decrypt(
            {
                name: KEY_ALGO,
                iv: iv,
            },
            key,
            ciphertext
        );
        return JSON.parse(bufToStr(decrypted));
    } catch (err) {
        console.error("Decryption failed:", err);
        throw new Error("Invalid password or corrupted data");
    }
}
