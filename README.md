<p align="center">
  <img src="public/gg.png" alt="Crypto Vision Logo" width="120" />
</p>

<h1 align="center">Crypto Vision</h1>

<p align="center">
  <strong>The power of crypto, at your fingertips.</strong>
</p>

<p align="center">
  A real-time cryptocurrency tracker built with React, powered by the CoinGecko API and Firebase. Track live prices, explore detailed coin data, manage your personal watchlist, and toggle between light & dark themes — all in one sleek interface.
</p>

<p align="center">
  <a href="https://crypto-vision-22485.web.app">🌐 Live Demo</a> •
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-deployment">Deployment</a>
</p>

---

## 📸 Overview

Crypto Vision is a full-featured cryptocurrency dashboard that provides:

- **Live market data** for 250+ coins with real-time prices, 24h changes, volume, and market cap
- **Detailed coin pages** with price change percentages across multiple timeframes (1h, 24h, 7d, 14d, 30d, 1yr)
- **User authentication** via Email/Password and Google Sign-In
- **Personal watchlist** synced to the cloud via Firebase Firestore
- **Dark/Light mode** toggle with persistent theme preference
- **Trending coins carousel** showcasing top movers in the market
- **Paginated coin listing** with instant search functionality

---

## ✨ Features

### 🏠 Home Page
- **Hero Banner** with animated trending coins carousel (auto-scrolling)
- **Coin Table** displaying rank, symbol, price, 24h change, volume, and market cap
- **Search Bar** for instantly filtering coins by name or symbol
- **Pagination** for easy navigation through 250+ coins (10 per page)

### 📊 Coin Detail Page
- Current price in USD with market cap rank badge
- **Price change table** across 6 timeframes: 1h, 24h, 7d, 14d, 30d, 1yr
- 24-hour high/low, market cap, and circulating supply stats
- Sanitized HTML description of the cryptocurrency
- Add/Remove from watchlist button (for authenticated users)

### 🔐 Authentication
- **Email & Password** sign-up and login
- **Google Sign-In** via Firebase Authentication popup
- Modal-based auth UI with tabbed Login/Sign Up forms

### ⭐ Watchlist
- Add/remove coins from your personal watchlist
- Watchlist data stored in **Firebase Firestore** (synced across devices)
- Accessible via the user sidebar drawer with current prices
- One-click delete from watchlist

### 🌗 Dark / Light Mode
- Toggle between dark and light themes
- Theme preference saved to `localStorage` for persistence
- Sun/Moon animated toggle switch

---

## 🛠 Tech Stack

| Category         | Technology                                                                 |
| ---------------- | -------------------------------------------------------------------------- |
| **Frontend**     | [React 18](https://reactjs.org/) with React Router v6                     |
| **UI Library**   | [Material UI (MUI) v5](https://mui.com/) — AppBar, Tabs, Modal, Pagination, Drawer, Avatar, etc. |
| **Carousel**     | [React Alice Carousel](https://github.com/maxmarinich/react-alice-carousel) |
| **Icons**        | [Font Awesome](https://fontawesome.com/) + [React Icons](https://react-icons.github.io/react-icons/) |
| **API**          | [CoinGecko API](https://www.coingecko.com/en/api) (free, no key required)  |
| **HTTP Client**  | [Axios](https://axios-http.com/)                                           |
| **Auth**         | [Firebase Authentication](https://firebase.google.com/docs/auth) (Email/Password + Google) |
| **Database**     | [Firebase Cloud Firestore](https://firebase.google.com/docs/firestore)     |
| **Hosting**      | [Firebase Hosting](https://firebase.google.com/docs/hosting)               |
| **Sanitization** | [DOMPurify](https://github.com/cure53/DOMPurify)                          |

---

## 📁 Project Structure

```
Crypto-Vision/
├── public/                         # Static assets
│   ├── index.html                  # HTML entry point
│   ├── favicon.ico                 # Favicon
│   ├── manifest.json               # PWA manifest
│   ├── robots.txt                  # SEO robots file
│   ├── MetaMask_Fox.png            # MetaMask branding asset
│   ├── gg.png                      # Logo (large)
│   └── gg1.png                     # Logo (small / favicon)
│
├── src/
│   ├── index.js                    # React entry point with BrowserRouter
│   ├── index.css                   # Global styles & CSS variables (theming)
│   ├── App.js                      # Root component with routing
│   ├── App.css                     # App-level styles
│   ├── CryptoContext.js            # Global state (auth, watchlist, currency, alerts)
│   ├── firebase.js                 # Firebase initialization (Auth + Firestore)
│   │
│   ├── config/
│   │   ├── api.js                  # CoinGecko API endpoint helpers
│   │   └── firebaseConfig.js       # Firebase project configuration
│   │
│   ├── components/
│   │   ├── Header.js               # Navigation bar with logo, dark mode toggle, auth
│   │   ├── Header.css
│   │   ├── Coins.js                # Coin listing page with search & pagination
│   │   ├── Coins.css
│   │   ├── CoinItem.js             # Single coin row in the listing table
│   │   ├── Footer.js               # Social links footer
│   │   ├── Footer.css
│   │   ├── Alert.js                # MUI Snackbar alert notifications
│   │   │
│   │   ├── Banner/
│   │   │   ├── Banner.js           # Hero section with title & tagline
│   │   │   ├── Banner.css
│   │   │   ├── Carousel.js         # Auto-scrolling trending coins carousel
│   │   │   └── banner1.jpg         # Banner background image
│   │   │
│   │   ├── Authentication/
│   │   │   ├── AuthModal.js        # Login/SignUp modal with Google auth
│   │   │   ├── Login.js            # Email/Password login form
│   │   │   ├── SignUp.js           # Email/Password registration form
│   │   │   ├── UserSidebar.js      # User profile drawer with watchlist
│   │   │   └── UserSidebar.css
│   │   │
│   │   └── DarkMode/
│   │       ├── DarkMode.js         # Theme toggle component
│   │       ├── DarkMode.css
│   │       ├── Sun.svg             # Light mode icon
│   │       └── Moon.svg            # Dark mode icon
│   │
│   └── routes/
│       ├── Coin.js                 # Coin detail page
│       └── Coin.css
│
├── firebase.json                   # Firebase Hosting configuration
├── .firebaserc                     # Firebase project alias
├── package.json                    # Dependencies & scripts
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** — [Download](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Crypto-Vision.git
cd Crypto-Vision
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Firebase (Optional — for Auth & Watchlist)

If you want to use your own Firebase project:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project
2. Enable **Authentication** → Sign-in methods → **Email/Password** and **Google**
3. Create a **Cloud Firestore** database (start in test mode)
4. Go to Project Settings → Your Apps → Add a **Web App** and copy the config
5. Update `src/config/firebaseConfig.js` with your credentials:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
export default firebaseConfig;
```

### 4. Start the Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## 🌍 Deployment

### Deploy to Firebase Hosting

#### 1. Install Firebase CLI (if not already installed)

```bash
npm install -g firebase-tools
```

#### 2. Login to Firebase

```bash
firebase login
```

#### 3. Initialize Firebase (first time only)

```bash
firebase init
```

When prompted:
- Select **Hosting**
- Choose your Firebase project (or create a new one)
- Set the **public directory** to `build`
- Configure as a **single-page app** → **Yes**
- **Do NOT overwrite** `build/index.html` if it already exists → **No**

#### 4. Build the Production Bundle

> ⚠️ **Important:** Always run the build **after** `firebase init` to ensure the correct `index.html` is in the `build/` folder.

```bash
npm run build
```

#### 5. Deploy

```bash
firebase deploy
```

Your app will be live at: `https://<your-project-id>.web.app`

---

## 📡 API Reference

This project uses the **CoinGecko API v3** (free tier, no API key required).

| Endpoint          | Description                       | Used In           |
| ----------------- | --------------------------------- | ----------------- |
| `/coins/markets`  | List coins with market data       | `App.js`, `Coins.js`, `UserSidebar.js` |
| `/coins/{id}`     | Get detailed data for a single coin | `Coin.js`       |
| `/coins/markets` (trending) | Top 20 coins by market cap | `Carousel.js`  |

> **Note:** The free CoinGecko API has rate limits. If you experience errors, wait a moment and refresh.

---

## 🧰 Available Scripts

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm start`       | Starts the development server on `localhost:3000` |
| `npm run build`   | Creates an optimized production build in `/build` |
| `npm test`        | Runs the test suite                               |
| `npm run eject`   | Ejects from Create React App (irreversible)       |

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ by <strong>Mounica</strong>
</p>
