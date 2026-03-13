# 🎬 Cine-Stream – Next.js Movie Discovery App

## 📸 Project Preview

![Cine-Stream UI](./app/ui.png)

---

A **modern movie discovery web application** built using **Next.js 15 and the TMDB API**.
Users can explore trending movies, search for titles, and save favorites.

This project demonstrates **modern frontend architecture**, including **Server-Side Rendering (SSR)**, **Client Components**, and **AI-assisted features**.

---

# 🚀 Features

## ✅ Level 1 – Next.js Migration

* Migrated React (Vite) project to **Next.js App Router**
* Implemented **file-based routing**
* Clean modular component structure
* Responsive movie browsing interface

Routes example:

```
/ → Homepage
/favorites → Saved movies
```

---

## ✅ Level 2 – Server Components (SSR)

* Fetches **Popular Movies from TMDB API on the server**
* Eliminates client-side loading delay
* Improves **SEO and performance**
* Uses **Server + Client component architecture**

Architecture:

```
Server Component
   ↓
Fetch TMDB API
   ↓
Client Component UI
```

---

## 🎥 Core Features

### 🔍 Movie Search

* Real-time search functionality
* Debounced API requests
* Clean search UI

### 🎬 Movie Feed

* Displays trending and popular movies
* Infinite scroll for seamless browsing
* Responsive grid layout

### ❤️ Favorites System

* Save favorite movies
* Persistent storage using **localStorage**
* Global state management using **React Context**

### 🤖 AI Mood Matcher

* Suggests movies based on mood
* Uses **Google Gemini AI API**
* Generates movie suggestions dynamically

---

# 🧠 Key Design Decisions

### Next.js App Router

The project uses **Next.js App Router** to enable modern routing and server components.

### Server + Client Architecture

* **Server Components** handle API fetching
* **Client Components** handle UI interactions

This improves performance and SEO.

### Context-Based Favorites

A **React Context Provider** manages favorite movies globally across the application.

### Optimized Search

Search queries use **debouncing** to reduce unnecessary API calls.

---

# 📂 Project Structure

```text
cine-stream-next/
│
├── api/                     # API utilities
│   ├── ai.js                # Gemini AI integration
│   └── tmdb.js              # TMDB API requests
│
├── app/                     # Next.js App Router
│   ├── favorites/
│   │   └── page.jsx         # Favorites page
│   ├── layout.tsx           # Root layout
│   ├── page.jsx             # Homepage (Server Component)
│   └── globals.css          # Global styles
│
├── components/              # Reusable UI components
│   ├── Hero.jsx
│   ├── Loader.jsx
│   ├── MovieCard.jsx
│   ├── MovieFeed.jsx
│   ├── MovieGrid.jsx
│   ├── Navbar.jsx
│   └── SearchBar.jsx
│
├── context/
│   └── FavoritesContext.jsx # Global state management
│
├── hooks/
│   ├── useDebounce.js
│   ├── useFavorites.js
│   └── useInfiniteScroll.js
│
├── public/                  # Static assets
│
├── utils/
│
├── README.md
└── prompts.md               # AI prompt history
```

---

# 🛠️ Technologies Used

### Frontend

* **Next.js 15**
* **React**
* **Tailwind CSS**

### APIs

* **TMDB API** – Movie data
* **Google Gemini API** – AI mood suggestions

### Development Tools

* Git & GitHub
* VS Code
* Node.js

---

# 🧪 How to Run the Project

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd cine-stream-next
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

---

### 4️⃣ Start the development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 🤖 AI Assistance Disclaimer

AI tools were used **for learning and debugging guidance**, including:

* Migrating React apps to Next.js
* Understanding Server vs Client Components
* Debugging hydration errors and SSR issues
* Improving project structure

All code was **implemented, tested, and adapted manually**.

Detailed prompts are documented in **`prompts.md`**.

---

# 👨💻 Author

**Krishna Kumar**
B.Tech CSE – JIMS Greater Noida
Frontend Developer Intern – **Prodesk IT**

---
