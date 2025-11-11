# Arabic Version Guide 🇪🇬

## Overview
The National Sleep Tracker now supports both **English** and **Arabic** languages with a smooth toggle system!

## Features ✨

### 🌐 Language Toggle
- Click the language button in the navbar to switch between English and Arabic
- Shows "ع" when in English mode (click to switch to Arabic)
- Shows "EN" when in Arabic mode (click to switch to English)
- Language preference is saved in localStorage

### 🎨 RTL Support
- Automatic Right-to-Left (RTL) layout when Arabic is selected
- Proper text alignment for inputs and forms
- Navbar menu reverses direction in Arabic
- All grids and layouts adapt to RTL

### 📝 Translated Components
All UI elements are fully translated:

#### Navbar
- Brand name, Dashboard, Leaderboard, Logout

#### Dashboard
- Welcome messages
- Stats cards (Total Sleep Hours, Average Sleep, Current Streak, Total Badges)
- Recent sleep logs
- Chart titles
- Empty states

#### Sleep Form
- Form labels (When did you sleep? When did you wake up?)
- Quality levels (terrible, poor, okay, good, excellent)
- Mood selector
- Notes placeholder
- Submit button

#### Login & Register
- Form labels
- Buttons
- Error messages
- Funny quotes

#### Leaderboard
- Page title and subtitle
- Filter buttons (Top Sleepers, Best Quality, Longest Streak, Most Dedicated)
- Stats display

#### Badges
- Rarity levels (Common, Rare, Epic, Legendary)
- Badge titles and descriptions (already in Arabic)
- Empty state message

### 🇪🇬 Egyptian Dialect
- Arabic translations use Egyptian dialect for a more casual, fun tone
- Maintains the humorous spirit of the original English version
- Examples:
  - "إزاي نمت النهارده؟" (How did you sleep today?)
  - "امتى نمت؟" (When did you sleep?)
  - "مين كسبان في النوم؟" (Who's winning at sleep?)

### 🎭 Fonts
Uses beautiful Arabic fonts from Google Fonts:
- **Cairo** - Modern, clean Arabic font
- **Tajawal** - Elegant and readable

## How to Use

### For Users
1. Log in to your account
2. Look for the language button in the navbar (🌐 icon)
3. Click it to toggle between English and Arabic
4. Your preference is automatically saved!

### For Developers

#### Translation System
Located in `frontend/src/utils/translations.js`:
```javascript
export const translations = {
  en: { /* English translations */ },
  ar: { /* Arabic translations */ }
};
```

#### Language Context
Located in `frontend/src/contexts/LanguageContext.jsx`:
- Provides `language`, `toggleLanguage()`, and `t()` functions
- Manages localStorage persistence
- Handles HTML dir and lang attributes

#### Using Translations in Components
```javascript
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { t, language, toggleLanguage } = useLanguage();
  
  return (
    <div>
      <h1>{t('welcomeBack')}</h1>
      <button onClick={toggleLanguage}>
        {language === 'en' ? 'ع' : 'EN'}
      </button>
    </div>
  );
}
```

## Adding New Translations

To add a new translation key:

1. Open `frontend/src/utils/translations.js`
2. Add the key to both `en` and `ar` objects:
```javascript
en: {
  myNewKey: "My English text"
},
ar: {
  myNewKey: "النص العربي"
}
```
3. Use it in your component: `{t('myNewKey')}`

## CSS RTL Support

The app automatically applies RTL styles when Arabic is selected:
- `direction: rtl` on body
- Reversed flexbox directions
- Right-aligned text in inputs
- Proper spacing and margins

## Technical Details

### State Management
- Language state managed by Context API
- Persisted in localStorage as `language` key
- Synced with HTML `lang` and `dir` attributes

### Performance
- Translations loaded once on app init
- No API calls for language switching
- Instant toggle with smooth transitions

### Browser Support
- All modern browsers
- RTL support in Chrome, Firefox, Safari, Edge
- Fallback fonts for systems without Arabic fonts

## Funny Egyptian Arabic Examples 😄

- "قالها واحد مش فاهم حاجة" - Said someone who doesn't understand anything
- "نمت أقل من 4 ساعات! القهوة صديقك المفضل يا مسهر!" - Slept less than 4 hours! Coffee is your best friend, night owl!
- "عيش الفوضى!" - Embrace the chaos!

## Contributing

Want to improve the Arabic translations or add more languages?
1. Fork the repository
2. Edit `frontend/src/utils/translations.js`
3. Test thoroughly with RTL layout
4. Submit a pull request

---

Made with ❤️ and ☕ for better sleep tracking in any language!
