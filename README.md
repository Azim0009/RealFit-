# APEXCLUB — Premium Fitness Club

Modern dark-themed fitness club website. Built with **React + Vite + React Router DOM + Tailwind CSS**.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
apexclub/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # Entry — sets up <BrowserRouter>
    ├── App.jsx               # Routes + layout
    ├── index.css             # Tailwind + global styles
    ├── assets/               # Hero / service images (replace freely)
    │   ├── hero.jpg
    │   ├── gym.jpg
    │   ├── pool.jpg
    │   ├── sauna.jpg
    │   └── training.jpg
    ├── components/
    │   ├── Header.jsx        # Sticky nav + mobile menu
    │   ├── Footer.jsx
    │   └── ServiceCard.jsx
    └── pages/
        ├── Home.jsx          # Hero, stats, services, features, CTA
        ├── About.jsx
        ├── Contact.jsx       # Phone, WhatsApp, Instagram, form
        └── NotFound.jsx
```

## Customize

- **Phone / WhatsApp / Instagram** → top of `src/pages/Contact.jsx`
- **Brand name & nav** → `src/components/Header.jsx`
- **Colors / fonts** → `tailwind.config.js` (primary = `#bef264` neon lime)
- **Images** → drop replacements into `src/assets/` keeping the same filenames
