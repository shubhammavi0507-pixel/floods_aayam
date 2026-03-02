# 🌊 Flood Disaster Response Dashboard

A modern disaster control room dashboard — **100% frontend, no backend required**.
Deploy instantly on Vercel for free.

## 🚀 Deploy to Vercel (3 steps)

1. Push this folder to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Click Deploy — done! ✅

Vercel auto-detects React and builds it for you. No configuration needed.

---

## 💻 Run Locally

```bash
npm install
npm start
```
Opens at http://localhost:3000

---

## 🧪 Test with Sample CSV

Upload `sample_data.csv` on the Upload page to see scoring in action.

### Required CSV columns:
```
location, number_of_people, injury_severity, water_level,
elderly_present, children_present, medical_emergency, food_shortage, hours_waiting
```

---

## 📊 Severity Score Formula

```
Score = (2 × people) + (6 × injury) + (4 × water_level) + (10 × medical_emergency)
      + (5 × elderly) + (5 × children) + (4 × food_shortage) + (1 × hours_waiting)
```

| Score | Level |
|---|---|
| ≥ 100 | 🔴 CRITICAL |
| 60–99 | 🟠 HIGH |
| 30–59 | 🟡 MEDIUM |
| < 30  | 🟢 LOW |

---

## ✨ Features

- **No backend** — everything runs in the browser
- CSV parsing with PapaParse
- Live distress call simulation (every 3–5 sec)
- Real-time severity ranking
- Color-coded table + bar chart
- Responsive dark UI

## 🛠 Tech Stack

React 18 · Recharts · PapaParse
