# Project: Cine-Stream (Next.js Migration)

This document records how AI tools were used during the development of the **Cine-Stream movie discovery application**, which was migrated from a React (Vite) project to **Next.js with Server-Side Rendering (SSR)**.

The project focuses on **modern frontend architecture**, including **Next.js App Router**, **Server Components**, and **Client Components**.

---

# Project Understanding & Planning

**Prompt style used:**

> Explain how a React movie app can be migrated to Next.js using the App Router and server-side rendering.

**Purpose:**

* Understand the difference between **Client-Side Rendering (CSR)** and **Server-Side Rendering (SSR)**
* Learn how Next.js routing differs from React Router
* Break the assignment into **Level 1 and Level 2 requirements**
* Plan the migration process before modifying the project

---

# Next.js Project Setup

**Prompt style used:**

> Explain how to initialize a Next.js project using the App Router and organize the folder structure properly.

**Purpose:**

* Understand the default Next.js project structure
* Learn the role of the **app directory**
* Decide how to organize reusable components, hooks, and utilities
* Ensure the project structure remains scalable and maintainable

---

# Migrating React Router to Next.js File-Based Routing

**Prompt style used:**

> How do routes work in Next.js App Router and how can I convert React Router routes into folder-based routes?

**Purpose:**

* Understand that Next.js uses **file-based routing**
* Replace React Router links with **Next.js Link component**
* Create routes such as:

```
/ → Home page
/favorites → Favorites page
```

* Ensure navigation works correctly after removing React Router

---

# Migrating Components from React (Vite) to Next.js

**Prompt style used:**

> What changes are required when moving a React component-based project into a Next.js environment?

**Purpose:**

* Identify which files should be copied from the old project
* Remove unnecessary files like:

```
main.jsx
App.jsx
vite.config.js
```

* Reuse existing components such as:

```
Navbar
MovieCard
MovieGrid
SearchBar
```

* Ensure compatibility with Next.js architecture

---

# Understanding Server Components vs Client Components

**Prompt style used:**

> Explain the difference between Server Components and Client Components in Next.js and when to use each.

**Purpose:**

* Learn that Next.js components are **Server Components by default**
* Understand when `"use client"` is required
* Identify which parts of the application require browser interaction
* Design a hybrid architecture using both server and client components

---

# Implementing Server-Side Movie Fetching (Level 2)

**Prompt style used:**

> How can API data be fetched in a Next.js Server Component instead of using useEffect?

**Purpose:**

* Move the **TMDB API request to the server**
* Fetch movie data before the page is sent to the browser
* Improve **initial load speed and SEO**
* Pass server-fetched data into a Client Component for UI rendering

---

# Managing Global State with React Context

**Prompt style used:**

> How can React Context be used to manage global state in a Next.js application?

**Purpose:**

* Implement a **Favorites system** for saving movies
* Use a **Context Provider** to share state across components
* Store favorite movies in **localStorage**
* Ensure compatibility with Next.js client-side execution

---

# Debugging Server vs Client Environment Issues

**Prompt style used:**

> Why do errors occur when using localStorage in Next.js and how can they be fixed?

**Error encountered:**

> localStorage is not defined

**Purpose:**

* Understand that **Next.js renders pages on the server**
* Learn that browser APIs such as:

```
localStorage
window
document
```

are not available during server rendering

**Outcome:**

* Implemented safe checks such as:

```
typeof window !== "undefined"
```

* Ensured browser-specific logic only runs on the client

---

# Handling Hydration and Rendering Issues

**Prompt style used:**

> What causes hydration mismatch errors in Next.js and how can they be resolved?

**Purpose:**

* Understand the hydration process in React
* Identify differences between server-rendered HTML and client-rendered HTML
* Fix issues caused by browser extensions or dynamic values
* Use appropriate safeguards when needed

---

# Integrating External APIs (TMDB & Gemini)

**Prompt style used:**

> How should external APIs be integrated into a Next.js application safely and efficiently?

**Purpose:**

* Use the **TMDB API** to fetch movie data
* Integrate **Gemini AI** for mood-based movie suggestions
* Understand environment variable usage
* Avoid exposing API keys in public repositories

---

# Documentation & Project Presentation

**Prompt style used:**

> How should a modern web development project be documented professionally for GitHub?

**Purpose:**

* Write a clear and structured README
* Explain features and architecture simply
* Provide setup instructions for other developers
* Document AI usage transparently

---

# 🧠 Overall Reflection

Using AI tools as a **learning assistant** helped me:

* Understand the **Next.js App Router architecture**
* Learn the difference between **SSR and CSR**
* Debug complex migration issues from React to Next.js
* Design a scalable project structure
* Gain confidence working with modern frontend frameworks

---

# ✅ Final Note

AI tools were used to **clarify concepts, debug issues, and improve implementation quality**.

All final code and architectural decisions were **implemented manually after understanding the logic**, ensuring real learning and professional development practices.

---
