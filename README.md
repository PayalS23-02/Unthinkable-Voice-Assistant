# 🎙️ Unthinkable Voice Assistant - Voice Command Shopping Assistant
### Built for Unthinkable Solutions | By Payal

**Unthinkable Voice Assistant** is an intelligent, voice-activated shopping list manager with real-time natural language processing (NLP), product & seasonal recommendations, smart substitute discovery, budget estimation, and multilingual Web Speech API integration.

---
 
## 🔗 Live Application & Links

- **🌐 Live Demo URL**: [https://unthinkable-voice-cart-ai.vercel.app](https://unthinkable-voice-cart-ai.vercel.app)
- **💻 GitHub Repository**: [https://github.com/PayalS23-02/Unthinkable-Voice-Assistant](https://github.com/PayalS23-02/Unthinkable-Voice-Assistant)

---

## ⚡ Brief Write-Up of Approach

> **Problem-Solving & Architectural Approach**
>
> Developed for **Unthinkable Solutions**, this application delivers a seamless voice-first shopping assistant without external server latency. We built a client-side architecture combining browser **Web Speech API**, a custom multi-lingual **NLP Engine**, and local reactive state management.
>
> 1. **Voice Recognition & Audio Feedback**: Wrapped Web Speech API with fallback simulation tools to guarantee 100% usability across all browsers. Speech synthesis (`window.speechSynthesis`) provides real-time spoken confirmations.
> 2. **NLP Engine**: A lightweight entity/intent extractor parses natural commands (e.g. *"Add 2 bottles of almond milk under $5"*), automatically extracting action, quantity, units, max price caps, organic preferences, and categories.
> 3. **Smart Suggestions**: Designed a tri-modal engine predicting low-stock items based on consumption cadence, highlighting seasonal produce discounts, and providing alternative substitutes (e.g. almond milk for dairy).
> 4. **Modern UI & UX**: Built with glassmorphism, animated microphone audio waveforms, budget subtotal calculations, category grouping, and JSON/TXT export options.

---

## ✨ Key Features

1. **Multilingual Voice Commands**:
   - Add/Remove/Search/Clear actions supported in English (🇺🇸), Spanish (🇪🇸), French (🇫🇷), German (🇩🇪), and Hindi (🇮🇳).
   - Real-time Speech Synthesis (TTS) spoken confirmations.
   - Interactive visual microphone wave animation.
   - Fallback voice simulator input & quick command chips.

2. **Smart Natural Language Processing (NLP)**:
   - Recognizes complex phrases like *"I need 3 organic honeycrisp apples"*, *"Add 2 bottles of water under $5"*, *"Remove milk"*, *"Find toothpaste under $5"*.
   - Auto-categorizes items into Dairy, Produce, Bakery, Beverages, Pantry, Meat, Snacks, Household.

3. **Smart Product Suggestions & Substitutes**:
   - **Low-Stock Predictor**: Recommends items you buy frequently before you run out.
   - **Seasonal Deals**: Highlights seasonal items with active discounts.
   - **Smart Substitutes**: 1-click alternative suggestions (e.g., plant-based milk alternatives).

4. **Shopping List & Budget Management**:
   - Real-time subtotal cost estimation.
   - Category group accordions.
   - Check off purchased items with celebratory confetti animations.
   - Export shopping lists as JSON or TXT.

5. **Voice-Activated Search & Filtering**:
   - Filter catalog items by max price slider ($1 - $50), organic tag, or category.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will run at `http://localhost:5173`.

### Production Build
```bash
npm run build
```

---

## 🌐 Hosting & Deployment Guide

### 1. ⚙️ Deploy Backend to Render
1. Go to [Render Dashboard](https://dashboard.render.com/) and click **New +** ➔ **Web Service**.
2. Connect your GitHub repository: `https://github.com/PayalS23-02/Unthinkable-Voice-Assistant`.
3. Configure the settings:
   - **Name**: `unthinkable-voice-assistant-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run server`
   - **Plan**: `Free`
4. Click **Deploy Web Service**.
5. Once deployed, copy your Render service URL (e.g., `https://unthinkable-voice-assistant-backend.onrender.com`).

---

### 2. ⚡ Deploy Frontend to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New...** ➔ **Project**.
2. Import the GitHub repository: `PayalS23-02/Unthinkable-Voice-Assistant`.
3. Configure project settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./` (or project root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. In **Environment Variables**, add:
   - `VITE_BACKEND_URL`: Paste your Render backend URL (e.g. `https://unthinkable-voice-assistant-backend.onrender.com`)
5. Click **Deploy**.
