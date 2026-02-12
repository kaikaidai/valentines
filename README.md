# Valentine's Overcooked 💖

A cute mini-game inspired by Overcooked where you cook a Valentine's dish and get asked a very important question!

## 🎮 How to Play

1. Select an ingredient (🥩 steak or 🥔 potato)
2. Use the action buttons to prepare them:
   - **Cut** turns 🥩 → 🥩🔪
   - **Boil** turns 🥔 → 🥔♨️
3. Once both are prepared, **Combine** them to make 🍝
4. Enjoy the surprise! 💕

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
