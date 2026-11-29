# 🌿 EcoPot — Sustainable Plant Pots (React + Vite)

A modern, responsive e-commerce web application for **EcoPot**, handcrafted biodegradable plant pots made from renewable materials. Converted from HTML/CSS/JS to **React.js + Vite**.

Live Demo: [https://ecc-rpws.vercel.app/](https://ecc-rpws.vercel.app/)

---

## ✨ Features

- **Component-Driven Architecture:** Clean, modular React components (`Navbar`, `Hero`, `About`, `Products`, `Benefits`, `Impact`, `Process`, `Reviews`, `FAQ`, `Newsletter`, `Contact`, `Footer`, `CartDrawer`, `CheckoutModal`, `ToastContainer`, `BackToTop`).
- **Interactive Shopping Cart:** Full state management with `localStorage` persistence, real-time quantity increments/decrements, item removal, cart clear confirmation, and animated badges.
- **Dynamic Product Filtering:** Filter across all 6 handcrafted pots by category (*All*, *Indoor*, *Outdoor*, *Hanging*, *Seed Starters*).
- **Interactive FAQ Accordion:** Clean collapsible questions and smooth expanding answers.
- **Sustainable Checkout Flow:** Modal popup with demo payment methods and simulated order placement with tree planting impact badge.
- **Responsive Design:** Polished for mobile screens, tablets, and high-resolution desktops.
- **Vercel & GitHub Ready:** Includes `vercel.json` routing configuration and `.gitignore`.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18 or higher) installed on your machine.

### Installation

1. Clone or download this repository:
   ```bash
   git clone <your-github-repo-url>
   cd eco
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open the displayed local URL in your browser (usually `http://localhost:5173`).

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

The compiled assets will be placed in the `dist/` directory. You can preview the production build locally with:

```bash
npm run preview
```

---

## 🌐 Deploying to Vercel

### Option 1: Via Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: Via GitHub Integration (Recommended)
1. Initialize a git repository and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Convert EcoPot to React + Vite"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Log into [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset will automatically detect **Vite**.
5. Click **Deploy**. Vercel will build and host your site live!

---

## 📁 Project Structure

```text
eco/
├── index.original.html        # Original vanilla HTML backup
├── script.js                  # Original vanilla JavaScript backup
├── styles.css                 # Original CSS backup
├── index.html                 # Vite entry point
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
├── vercel.json                # Vercel deployment routing
├── .gitignore                 # Ignored files
├── README.md                  # Documentation
└── src/
    ├── main.jsx               # React DOM entry
    ├── App.jsx                # Root application component
    ├── index.css              # EcoPot design system and styling
    ├── data/
    │   └── products.js        # Products dataset
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Products.jsx
        ├── Benefits.jsx
        ├── Impact.jsx
        ├── Process.jsx
        ├── Reviews.jsx
        ├── FAQ.jsx
        ├── Newsletter.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── CartDrawer.jsx
        ├── CheckoutModal.jsx
        ├── ToastContainer.jsx
        └── BackToTop.jsx
```

---

## 📄 Original Backups
Your original `index.original.html`, `script.js`, and `styles.css` remain preserved in this repository for historical reference.

