# 🌐 GeoQuiz — World Capitals Challenge

A clean, fast, and fun quiz game to test your knowledge of world capitals. Choose a continent, answer 12 questions, and beat your high score!

![GeoQuiz Preview](https://img.shields.io/badge/Status-Ready%20to%20Play-brightgreen) ![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

- **6 Region Modes** — Africa, Asia, Europe, Americas, Oceania, or All Continents
- **Difficulty Mix** — Every quiz blends Easy, Medium, and Hard questions
- **15-second Timer** — Speed bonus: answer fast to earn more points
- **Streak System** — Keep a streak going for bragging rights 🔥
- **Answer Review** — See what you got right/wrong at the end
- **Grade System** — From "Explorer in Training" to "World Expert 🏆"
- **No dependencies** — Pure HTML, CSS, and vanilla JavaScript
- **Mobile friendly** — Responsive layout for all screen sizes

## 🚀 Getting Started

### Option 1: Open directly in browser
Just open `index.html` in any modern browser — no server needed.

### Option 2: Serve locally (optional)
```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```
Then visit `http://localhost:8080`

### Option 3: Deploy to GitHub Pages
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source branch to `main` and folder to `/ (root)`
4. Your quiz will be live at `https://<username>.github.io/<repo>/`

## 📁 Project Structure

```
capitals-quiz/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles (dark theme, responsive)
├── js/
│   ├── data.js         # Quiz questions — 100+ questions across 6 continents
│   └── quiz.js         # Game logic: timer, scoring, screens, navigation
└── README.md
```

## 🎮 How to Play

1. **Pick a region** on the home screen
2. **Select the correct capital** from 4 options before the timer runs out
3. Earn **1–3 points** per correct answer based on speed
4. Build a **streak** for bonus bragging rights
5. Review your answers and try to beat your score!

## 📊 Scoring

| Condition | Points |
|-----------|--------|
| Correct answer (10–15s left) | ⚡ 3 pts |
| Correct answer (5–9s left)   | 2 pts |
| Correct answer (0–4s left)   | 1 pt |
| Wrong or timed out           | 0 pts |

## 🌍 Question Coverage

| Region       | Easy | Medium | Hard | Total |
|--------------|------|--------|------|-------|
| Africa       | 6    | 6      | 6    | 18    |
| Asia         | 6    | 6      | 6    | 18    |
| Europe       | 6    | 6      | 6    | 18    |
| Americas     | 6    | 6      | 6    | 18    |
| Oceania      | 4    | 4      | 6    | 14    |
| All Regions  | 5    | 5      | 5    | 15 (random mix) |

## 🛠️ Customization

### Add new questions
Edit `js/data.js` and add entries to the relevant continent array:

```js
{
  country: "Iceland",
  capital: "Reykjavik",
  options: ["Reykjavik", "Akureyri", "Hafnarfjörður", "Kópavogur"],
  difficulty: "medium"  // "easy" | "medium" | "hard"
}
```

### Change timer duration
In `js/quiz.js`, find:
```js
state.totalTime = 15;
```
Change `15` to any number of seconds.

### Change number of questions per quiz
In `js/quiz.js`, find the `startQuiz` function and adjust the `.slice(0, N)` values.

## 📄 License

MIT — free to use, modify, and share.
