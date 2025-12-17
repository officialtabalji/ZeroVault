# ZeroVault

ZeroVault is a secure, offline-first password manager that runs entirely in your browser using the Web Crypto API.

## Security Architecture

**ZeroVault follows a Zero-Knowledge architecture.**
- **Master Password**: Your master password is the *only* key to your data. It is never stored, sent to a server, or written to disk.
- **Encryption**:
  - **Key Derivation**: PBKDF2-HMAC-SHA256 with 100,000 iterations is used to derive a 256-bit AES key from your password and a random 16-byte salt.
  - **Vault Encryption**: The entire vault (metadata + passwords) is encrypted using AES-256-GCM.
  - **Storage**: The encrypted blob (ciphertext + IV + Salt) is stored in the browser's IndexedDB.

### Threat Model

| Threat | Mitigation |
|--------|------------|
| **Database Leak** | Data is AES-256 encrypted. Without the master password, the blob is useless. |
| **Rainbow Tables** | Each vault uses a unique, random 16-byte salt for key derivation. |
| **Network Snooping** | ZeroVault is offline-first. No password data is ever sent over the network. |
| **XSS / Malware** | If your browser or device is compromised, no password manager is safe. ZeroVault relies on the security of the browser environment. |

## Features

- 🔒 **AES-256-GCM Encryption**: Military-grade encryption for your data.
- ⚡ **Offline First**: All data stays on your device.
- 📋 **Secure Clipboard**: Copy passwords easily.
- 📦 **Import/Export**: Backup your encrypted vault as a JSON file.
- 🌓 **Modern UI**: Clean, dark-mode interface.

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Disclaimer

This software is provided "as is", without warranty of any kind. Use at your own risk.
**If you lose your master password, your data is lost forever.**
