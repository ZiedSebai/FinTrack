**FinTrack+** is a full-stack personal finance tracker built for clarity, speed, and real-time insight.  
It helps you monitor investments, manage daily and monthly expenses, and stay within your daily budget — all through a responsive, data-driven dashboard.
![MixCollage-29-Oct-2025-01-53-PM-8463](https://github.com/user-attachments/assets/d4c9098f-8c13-41bb-ad6b-6f090d8c10d2)


---

## 🚀 Core Features

- **Real-time portfolio tracking** — live total value and per-asset pricing  
- **Visual dashboard** — portfolio overview and expense charts for instant insight  
- **Expense management** — add, categorize, and analyze expenses by day and month  
- **Daily budget tracking** — configurable budget with color-coded spend indicators  
- **Secure authentication** — JWT-based login and API access  

---

## 🎨 Design & UX Highlights

- **Card-based layout** — clean, elevated cards with strong visual hierarchy  
- **Color semantics** — green for gains, red for losses or overspending  
- **Responsive design** — built with Tailwind CSS for smooth adaptation from mobile to desktop  
- **Consistent iconography** — powered by `lucide-react` for clarity and polish  
- **Crisp typography & whitespace** — large display values and balanced layouts  
- **Instant feedback** — loading states, clear errors, and confirmations for all user actions  
- **Intuitive charts** — well-balanced portfolio and expense visualizations  

---

## ⚡ Real-Time Performance

- **Server-Sent Events (SSE)** — live updates for portfolio prices without polling  
- **Parallelized fetching** — concurrent pricing requests with retry on failure  
- **Socket.IO foundation** — supports push updates for asset changes  
- **Optimized intervals** — fast yet respectful of API rate limits  

---

## 🧭 User Experience

- **Summaries first** — totals and KPIs appear before detailed tables  
- **Focused forms** — minimal fields, clear validation, instant feedback  
- **Budget awareness** — live daily total vs. budget indicator (green/red)  
- **Clear states** — loading, success, and error states handled gracefully  

---

## 🧱 Technical Stack

**Frontend**
- React + Vite  
- Tailwind CSS  
- lucide-react icons  

**Backend**
- Node.js + Express  
- MongoDB + Mongoose  
- JWT authentication middleware  

**Data Layer**
- Axios with auth interceptor  
- SSE (Server-Sent Events) for live streaming updates  
- Alpha Vantage for asset pricing (with crypto fallbacks and caching)  

---

## 📊 App Pages

| Page | Description |
|------|--------------|
| **Dashboard** | Portfolio total and monthly expense overview with charts |
| **Portfolio** | Real-time asset tracking, add/remove assets instantly |
| **Expenses** | Add expenses, view monthly and daily totals with budget indicator |
| **Profile** | Manage email, currency, and daily budget |

---

## 🧩 Future Enhancements

- Compact daily expenses chart  
- Per-category color legend  
- “Δ since last update” badge on portfolio totals  
- Expense export to CSV  

---

