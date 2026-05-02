# 📄 Monochrome Cover Letter Generator

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Web%20%7C%20Windows%20%7C%20Android-black?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-white?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Local-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Stack-TypeScript%20%7C%20React%20%7C%20Expo-blue?style=for-the-badge" />
</p>

> A **Technical Brutalist** cover letter generation suite — fully offline, zero-server, cross-platform. Generate personalized `.docx` cover letters in bulk from a CSV or individually via manual entry.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗂️ **Batch Mode** | Upload a `.docx` template + `.csv` data file → generate all letters + download as a `.zip` |
| ✍️ **Single Mode** | Fill in fields manually to generate a single personalized cover letter |
| 📋 **Log History** | Persistent local audit trail of every generation event (success/fail) |
| 👤 **User Profile** | Onboarding flow to store your identity (name, email, LinkedIn) used in templates |
| 🔒 **100% Local** | All processing is done on your device — no data is ever sent to a server |
| 🎨 **Brutalist UI** | Monochrome terminal-aesthetic design system |

---

## 🏗️ Project Structure

```
cover-letter-generator/
│
├── core/                   # Shared TypeScript library (docx engine, CSV parser, bulk generator)
│   └── src/
│       ├── docxEngine.ts
│       ├── csvParser.ts
│       ├── bulkGenerator.ts
│       └── index.ts
│
├── web/                    # Vite + React 19 web app (also powers the Windows/Tauri desktop app)
│   ├── src/
│   │   ├── components/     # BatchMode, SingleMode, LogHistory, Profile, Onboarding, etc.
│   │   ├── hooks/          # useDatabase.ts (localStorage persistence)
│   │   └── App.tsx
│   └── src-tauri/          # Tauri configuration for native Windows .exe / .msi build
│
├── mobile/                 # Expo (React Native) app for Android
│   ├── components/         # BatchMode, SingleMode, LogHistory, Profile, Onboarding, TerminalInput
│   ├── hooks/              # useDatabase.ts (AsyncStorage persistence)
│   ├── coreLib.ts          # Inlined core library for EAS cloud builds
│   └── App.tsx
│
├── cover_letter_generator.py            # Legacy Python CLI version
├── cover_letter_generator_standalone.py # Standalone Python version
├── Assistant_Professor_Cover_Letter_Template.docx  # Example template
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- For mobile: [Expo Go](https://expo.dev/go) on your Android device
- For desktop: [Rust + Tauri CLI](https://tauri.app/v1/guides/getting-started/prerequisites)

---

### 1. 🌐 Web App

```bash
# Install dependencies for the shared core library
cd core
npm install

# Install and run the web app
cd ../web
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

### 2. 🖥️ Windows Desktop App (Tauri)

```bash
cd web
npm install
npm run tauri dev       # Development mode
npm run tauri build     # Build .exe / .msi installer
```

---

### 3. 📱 Android Mobile App (Expo)

```bash
cd mobile
npm install

# Start the dev server
npx expo start

# Or connect via USB with ADB:
npx expo start --android
```

Open **Expo Go** on your tablet/phone and scan the QR code, or let ADB push it directly.

---

## 📄 Template Format

The generator uses **docxtemplater** syntax for merge fields inside your `.docx` template.

```
Dear {targetName},

I am writing to apply for the position of {roleTitle} at {targetCompany}.

{description}

Sincerely,
{userName}
{email}
```

**CSV columns map directly to template fields:**

| CSV Header | Template Tag | Description |
|---|---|---|
| `targetName` | `{targetName}` | Recipient's name |
| `targetCompany` | `{targetCompany}` | Organization name |
| `roleTitle` | `{roleTitle}` | Job title |
| `College Name` | Used as file name | Used for output file naming |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Core Engine | TypeScript, PizZip, Docxtemplater, JSZip, PapaParse |
| Web / Desktop UI | React 19, Vite, TailwindCSS, Tauri |
| Mobile | Expo (React Native), AsyncStorage, expo-file-system, expo-sharing |
| Legacy CLI | Python 3, python-docx, tkinter |

---

## 📦 Building for Production

### Web
```bash
cd web && npm run build
# Output in web/dist/
```

### Windows Installer
```bash
cd web && npm run tauri build
# Output in web/src-tauri/target/release/bundle/
```

### Android APK (via EAS)
```bash
cd mobile
npx eas build --platform android --profile preview
```

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

<p align="center">Made with ⚡ — 100% Local. 0% Cloud.</p>
