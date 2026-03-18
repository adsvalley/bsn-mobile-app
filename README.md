# ADS VALLEY — Application Mobile

Application mobile officielle d'Ads Valley, développée avec **React Native + Expo**.

## 📱 Aperçu

| Écran | Description |
|-------|-------------|
| **Accueil** | Hero animé, stats, services en vedette, process étapes |
| **Services** | Liste complète de 10 services avec accordéon expandable |
| **Projets** | Portfolio filtrable par catégorie |
| **Formations** | 4 formations détaillées avec programme et CTA |
| **Contact** | Coordonnées, liens sociaux, formulaire de contact |

## 🎨 Design System

- **Couleur principale** : `#00C8FF` (Cyan électrique)
- **CTA** : `#FF5F2E` (Orange vif)
- **Background** : `#060610` (Noir profond)
- **Typographie** : Native System (remplaçable par Syne)

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn
- Expo CLI : `npm install -g expo-cli`
- EAS CLI (pour builds) : `npm install -g eas-cli`

### Setup
```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npx expo start

# 3. Scanner le QR code avec Expo Go (iOS/Android)
```

## 📦 Build de production

### Android (APK / AAB)
```bash
eas build --platform android
```

### iOS (IPA)
```bash
eas build --platform ios
```

> ⚠️ Pour iOS, un compte Apple Developer ($99/an) est requis.

## 📁 Structure du projet

```
AdsValleyApp/
├── App.tsx                    # Point d'entrée + Navigation
├── app.json                   # Config Expo
├── package.json
├── tsconfig.json
└── src/
    ├── theme.ts               # Design system (couleurs, spacing...)
    ├── components/
    │   └── TabBarIcon.tsx     # Icône tab bar animée
    └── screens/
        ├── HomeScreen.tsx     # Accueil
        ├── ServicesScreen.tsx # Services (accordéon)
        ├── ProjectsScreen.tsx # Portfolio
        ├── FormationScreen.tsx# Formations
        └── ContactScreen.tsx  # Contact + Formulaire
```

## 🔧 Personnalisation

### Couleurs
Modifier `src/theme.ts` :
```ts
export const COLORS = {
  accent: '#00C8FF',   // Couleur principale
  cta: '#FF5F2E',      // Boutons d'action
  // ...
};
```

### Contenu
Chaque écran contient ses données en haut du fichier sous forme de constantes pour faciliter les mises à jour.

### Fontes personnalisées
Pour utiliser la fonte Syne :
```bash
npx expo install expo-font @expo-google-fonts/syne
```

## 📞 Contact

- 🌐 [adsvalley.io](https://adsvalley.io)
- 📧 contact@adsvalley.io
- 📱 +216 53 814 813
- 📍 Technopole Borj Cedria, Pépinière ISTIC
