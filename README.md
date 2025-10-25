# PocketTranslate

> Production-ready offline translator & phrasebook app built with React Native

PocketTranslate is a fully offline iOS-first translation app featuring gesture-first navigation, rich animated micro-interactions, local-only data, and IAP monetization.

## Features

- ✅ **Fully Offline** - Works entirely offline with local translation packs
- 🎨 **Beautiful UI** - iOS-first design with physics-based animations
- 🔒 **Privacy-First** - All data stays on device
- 📚 **Phrasebook** - Pre-loaded common phrases across categories
- 🌍 **Multi-Language** - Support for 10+ language pairs
- ⭐ **Pro Features** - Extra packs and unlimited custom phrases via IAP
- 🎭 **Dark Mode** - Full light/dark theme support
- ♿ **Accessible** - VoiceOver and Dynamic Type support

## Tech Stack

- **React Native 0.75+** with TypeScript and New Architecture
- **React Native Reanimated 3** for smooth animations
- **React Native Gesture Handler** for gesture-first interactions
- **React Native Skia** for custom rendering
- **React Navigation** for navigation
- **Zustand** for state management
- **WatermelonDB** for local database (planned)
- **react-native-iap** for in-app purchases
- **react-native-tts** for text-to-speech

## Project Structure

```
PocketTranslate/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # Main app screens
│   ├── navigation/       # Navigation configuration
│   ├── stores/           # Zustand stores
│   ├── hooks/            # Custom React hooks
│   ├── theme/            # Theme configuration
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   ├── services/         # Business logic services
│   └── database/         # Database models
├── ios/                  # iOS native code
├── android/              # Android native code (future)
└── assets/               # Static assets

```

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9
- Xcode 15+ (for iOS development)
- CocoaPods

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PocketTranslate
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS pods:
```bash
cd ios && pod install && cd ..
```

4. Start Metro bundler:
```bash
npm start
```

5. Run on iOS:
```bash
npm run ios
```

## Development

### Scripts

- `npm start` - Start Metro bundler
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Run TypeScript compiler check
- `npm test` - Run tests

### Code Style

This project uses ESLint and Prettier for code formatting. Run `npm run format` before committing.

## Architecture

### State Management

The app uses Zustand for state management with the following stores:

- **TranslateStore** - Translation state and logic
- **PhrasebookStore** - Phrasebook phrases and categories
- **PacksStore** - Translation pack management
- **HistoryStore** - Translation history
- **SettingsStore** - App settings
- **IAPStore** - In-app purchase state

### Navigation

The app uses React Navigation with:
- Bottom Tab Navigator for main screens
- Native Stack Navigator for modal flows

### Theme System

Comprehensive theme system with:
- Light and dark color schemes
- Typography scale based on iOS Human Interface Guidelines
- 8pt spacing grid
- Semantic color tokens

## Screens

1. **Translate** - Main translation interface with language swap
2. **Phrasebook** - Categorized phrase collection
3. **Packs** - Download and manage translation packs
4. **History** - View past translations
5. **Settings** - App configuration and Pro upgrade

## Offline-First Design

All translation operations work offline:
- Local dictionary with Full-Text Search
- On-device NMT (Neural Machine Translation) packs
- Local TTS (Text-to-Speech)
- SQLite database for data persistence

## Monetization

### IAP Products

- **Pro Lifetime** - $9.99 one-time purchase
- **Pro Monthly** - $2.99/month subscription

### Pro Features

- Unlock all language packs
- Unlimited custom phrases
- Priority support

## Performance

- Bundle size optimized
- FlatList virtualization for long lists
- Reanimated worklets for 60fps animations
- Lazy loading of translation packs

## Accessibility

- Full VoiceOver support
- Dynamic Type scaling
- High contrast colors
- Descriptive accessibility labels

## Future Enhancements

- [ ] Camera translation (OCR)
- [ ] Offline speech recognition
- [ ] Conversation mode
- [ ] Widget support
- [ ] iCloud sync (opt-in)
- [ ] Additional language packs
- [ ] Custom dictionary
- [ ] Import/export functionality

## Contributing

This is a production app. Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

Copyright © 2025 PocketTranslate

---

Built with ❤️ using React Native
