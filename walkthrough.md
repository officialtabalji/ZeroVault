# ZeroVault MVP Walkthrough

ZeroVault is a secure, offline-first password manager featuring a premium "Glassmorphism 2.0" aesthetic and robust client-side encryption.

## Features Implemented

### 1. Security Core
- **Zero-Knowledge Architecture**: The master password never leaves the client.
- **AES-256-GCM Encryption**: All vault data is encrypted using Web Crypto API.
- **PBKDF2 Key Derivation**: Master password is strengthened with 100,000 iterations and a unique salt.
- **Secure Storage**: Encrypted blobs are stored in IndexedDB via `idb-keyval`.

### 2. Premium UI/UX
- **Glassmorphism 2.0**: Deep, layered glass effects with `backdrop-blur-xl` and subtle borders.
- **Micro-Interactions**:
    - Buttons with tactile click (scale) and hover lift effects.
    - "Copied!" tooltip with auto-fade.
    - Shake animation on incorrect password.
    - Success glow and zoom-out on unlock.
- **Responsive Design**: Mobile-ready with a custom sidebar/drawer navigation.

### 3. Animations (Framer Motion)
- **Ambient Motion**: Background blobs breathe and rotate gently for a "living" feel.
- **Page Transitions**: Smooth slide-in and fade-out transitions between Setup, Unlock, and Dashboard views.
- **List Layouts**: Staggered entry animations for password cards.

### 4. Code Quality
- **Clean Architecture**: Separation of concerns (`VaultContext`, `Storage`, `Crypto`).
- **Modern Stack**: React + Vite + Tailwind CSS.
- **No External Crypto Libs**: Relies purely on native browser APIs for maximum trust.

## Verification
- [x] **Setup Flow**: Account creation with password confirmation works.
- [x] **Unlock Flow**: Correct password unlocks; incorrect one shakes. Reset functionality wipes data securely.
- [x] **Dashboard**: Adding, editing, deleting, and searching passwords works.
- [x] **Persistence**: Data survives page reloads (IndexedDB).
- [x] **Responsiveness**: Layout adapts to mobile and desktop.

## Repository
The code is live at: [https://github.com/officialtabalji/ZeroVault](https://github.com/officialtabalji/ZeroVault)
