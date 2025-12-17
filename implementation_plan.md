# ZeroVault Implementation Plan

ZeroVault is a secure, offline-first password manager MVP running entirely in the browser. It prioritizes security using the Web Crypto API and zero-knowledge principles.

## User Review Required

> [!IMPORTANT]
> **Zero-Knowledge Architecture**: The master password is NEVER stored. If lost, the data is irretrievable. This is a core security feature.

> [!WARNING]
> **Browser Storage**: Data is stored in IndexedDB. Clearing browser data will delete the vault unless exported.

## Proposed Changes

### Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Cryptography**: Native Web Crypto API
- **Storage**: IndexedDB (via `idb` library or raw API - will use raw/simple wrapper to avoid deps if possible, or a lightweight wrapper)

### Security Core (`src/utils/crypto.js`)
We will implement a `CryptoService` class/module containing:
- `deriveKey(password, salt)`: PBKDF2-HMAC-SHA256, 100,000 iterations. Returns a `CryptoKey`.
- `encryptVault(data, key)`: AES-GCM-256. Generates unique IV. Returns `{ ciphertext, iv, salt }` (salt is stored with vault).
- `decryptVault(encryptedVault, password)`: Re-derives key using stored salt, decrypts using stored IV.
- `generateSalt()` / `generateIV()`: `crypto.getRandomValues`.

### Data Model
**Vault Structure (Plaintext)**
```json
{
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "entries": [
    {
      "id": "uuid",
      "site": "example.com",
      "username": "user",
      "password": "secretpassword",
      "notes": "..."
    }
  ]
}
```

**Storage Structure (IndexedDB)**
Store: `vaults`
Key: `default`
Value:
```json
{
  "id": "default",
  "data": "ArrayBuffer(ciphertext)",
  "iv": "ArrayBuffer",
  "salt": "ArrayBuffer",
  "version": 1
}
```

### Component Architecture

**1. App Shell (`App.jsx`)**
- Handles routing (Setup vs Unlock vs Dashboard).
- Manages global `VaultContext`.

**2. Contexts**
- `VaultContext`: Holds the decrypted vault state in memory. Cleared on lock/timeout.

**3. Views**
- `SetupView`: Form to create a new vault.
- `UnlockView`: Form to input master password.
- `DashboardView`: Main UI.

**4. Components**
- `PasswordList`: Virtualized or simple list of entries.
- `PasswordItem`: Reusable row component.
- `EntryModal`: Add/Edit form.
- `SecureClipboard`: Helper to copy and clear after 30s.

## Verification Plan

### Automated Tests
- Since this is an MVP without a full test runner setup requested, we will create a `src/test-crypto.js` that runs on startup in dev mode to verify crypto vectors (sanity check).

### Manual Verification
1. **Setup**: Create a vault, ensure it saves to IDB.
2. **Reload**: Reload page, ensure it prompts for unlock.
3. **Bad Password**: Ensure unlock fails with incorrect password.
4. **Encryption**: Export JSON, inspect it to ensure no plaintext exists.
5. **Persistence**: Clear browser data, ensure vault is gone (expected).
