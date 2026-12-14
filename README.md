# Veyrix landing page (React + Vite)

## Chalane ke liye (Node 20.19+ chahiye)
    npm install
    npm run dev       # local preview, phone par bhi (same Wi-Fi)
    npm run build     # dist/ folder hosting par upload karein

## Kya kahan hai
- src/components/   page ke sections (text yahin badlein)
- src/styles.css    colors (:root) aur responsive layout
- src/reveal.js     scroll animations
- src/globe.js      3D globe, orbit ring, platform rings
- src/wallet.jsx    wallet connect + BNB Smart Chain switch
- public/assets/    logo images, fonts
- scripts/          logo se images dobara banane ka script (Python: Pillow)

## Launch se pehle
- Dashboard section me DEMO data hai (Dashboard.jsx). Real data contract/backend se aayega.
- Wallet button sirf connect aur network switch karta hai. Koi payment ya approval nahi.
- Footer ka risk note rakhein aur apne desh ke crypto aur referral/MLM niyam kisi lawyer se check karwayein.
- index.html me og:image ko apne domain ke poore URL se badlein.
- Fonts: Montserrat aur DM Sans (SIL Open Font License).
