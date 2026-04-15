# MtaaHub — Connecting Kenyans Abroad
### React Native (Expo) App

A premium mobile app for the Kenyan diaspora community, featuring Events, Community, Businesses, and Messaging — built with a luxury dark gold aesthetic.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

```bash
# 1. Navigate to project folder
cd MtaaHub

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

### Running on Device
1. Open **Expo Go** on your phone
2. Scan the QR code shown in the terminal
3. The app will load on your device

### Running on Simulator
```bash
# iOS Simulator (Mac only)
npm run ios

# Android Emulator
npm run android
```

---

## 📱 Screens

| Screen | Description |
|--------|-------------|
| **Splash** | Animated gold city skyline intro |
| **Login** | Email/password + Google/Apple auth |
| **Events** | Browse UK/Australia events with filters |
| **Event Detail** | Full event info, map, organizer, tickets |
| **Community** | Social feed with posts, likes, comments |
| **Create Post** | Post composer with image upload |
| **Post Detail** | Expanded post with comment thread |
| **Messages** | Direct messaging with other members |
| **Businesses** | Directory of Kenyan-owned businesses |
| **Business Detail** | Full business info, map, contact actions |
| **Saved Businesses** | Bookmarked businesses |
| **Profile** | User profile with stats and settings |

---

## 🎨 Design System

**Colors:**
- Background: `#0D0B08` (near black)
- Gold: `#C9A84C` (primary accent)
- Gold Light: `#E8C97A`
- Cards: `#1A1610`
- Text: `#F0E6CC`

**Theme:** Luxury dark — premium feel inspired by Kenyan heritage and diaspora pride.

---

## 📁 Project Structure

```
MtaaHub/
├── App.js                          # Root component
├── app.json                        # Expo config
├── package.json
└── src/
    ├── theme/
    │   └── colors.js               # Design tokens
    ├── data/
    │   └── mockData.js             # Sample data
    ├── components/
    │   ├── UI.js                   # Reusable components
    │   └── BottomTabBar.js         # Custom tab navigation
    ├── navigation/
    │   └── AppNavigator.js         # All routes
    └── screens/
        ├── SplashScreen.js
        ├── LoginScreen.js
        ├── EventsScreen.js
        ├── EventDetailScreen.js
        ├── CommunityScreen.js      # Feed + Create + Detail + Messages
        ├── BusinessesScreen.js     # List + Detail + Saved
        └── ProfileScreen.js
```

---

## 🔧 Next Steps (Production)

- [ ] Connect to a real backend API (Laravel recommended!)
- [ ] Add Supabase or Firebase for auth
- [ ] Implement real-time messaging with WebSockets
- [ ] Push notifications via Expo Notifications
- [ ] Google Maps integration for venue maps
- [ ] Payment processing for ticket purchases
- [ ] App Store / Play Store deployment via `eas build`

---

Built with ❤️ for the Kenyan diaspora
# mubab
