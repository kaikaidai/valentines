# Iris' Valentine's Kitchen 💖

A cute mini-game inspired by Overcooked where you cook a Valentine's dish and get asked a very important question!

## 🎮 How to Play

**Steak:**
1. **Drag** 🥩 to **Chopping Board** 🔪 - wait for it to cut
2. **Drag** cut steak to **Grill** 🔥 - watch carefully, don't burn it!
3. **Drag** grilled steak to **Plate** 🍽️

**Wheat/Pasta:**
1. **Drag** 🌾 to **Chopping Board** 🔪 - prep the wheat
2. **Drag** prepped wheat to **Boiling Pot** ♨️ - watch the timer!
3. **Drag** pasta to **Plate** 🍽️

Once both are plated, they automatically combine into a perfect dish! 🍝

Then enjoy the surprise! 💕

**Pro tip:** Both the grill and pot can burn ingredients if left too long - watch for the red flashing warning!

## 🚀 Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📦 Deploy to GitHub Pages

This project is configured to automatically deploy to GitHub Pages when you push to the `main` branch.

### First-time setup:

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit: Valentine's Overcooked game"
git push origin main
```

2. Enable GitHub Pages:
   - Go to your repo settings on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Build and deployment", set **Source** to "GitHub Actions"

3. The GitHub Action will automatically build and deploy your site

Your game will be live at: `https://kaikaidai.github.io/valentines/`

## 🛠️ Tech Stack

- **Vite** - Fast build tool
- **React** - UI library
- **TypeScript** - Type safety
- **canvas-confetti** - Celebration effects
- **GitHub Pages** - Free hosting

## 💝 Features

- Click-to-select ingredient system
- 3-step progression tracker
- Confetti and heart animations
- Playful Valentine's proposal with moving "No" button
- Mobile-friendly responsive design
- Cute pink gradient theme

---

Made with 💖 for Valentine's Day
