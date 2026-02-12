# 🥇 DevBlog Pro

DevBlog Pro is a **production-grade blogging platform** built with a strong focus on
**frontend engineering, performance, SEO, authentication workflows, and real-world UX patterns**.

This project demonstrates how a modern content platform is built end-to-end, similar to
products used at **MAANG and top MNCs**.

---

## 🚀 Features

### 🔐 Authentication

- Signup & Login with **Email or Phone**
- OTP-based verification
- Forgot password with OTP
- JWT-based authentication
- Protected routes (Dashboard, Editor)

### ✍️ Blogging

- Markdown-based blog editor
- Draft & Publish workflow
- SEO-friendly URLs (slug-based)
- Reading time estimation
- Public blog feed
- Individual blog pages

### ❤️ Engagement

- Like / Unlike blogs (optimistic UI)
- Bookmark blogs
- Nested comments with replies
- Real-time UI updates using React Query

### 📊 Analytics Dashboard

- Total blogs, views, likes
- Engagement rate calculation
- Views-over-time chart
- Filter-ready dashboard architecture

### ⚡ Performance & UX

- Infinite scrolling (cursor-based pagination)
- Optimistic UI updates
- Skeleton loaders
- SEO meta tags & Open Graph
- Lighthouse-friendly structure

---

## 🧠 Tech Stack

### Frontend

- React + TypeScript
- Redux Toolkit
- React Query
- React Router
- Tailwind CSS
- Framer Motion
- Recharts
- React Helmet Async
- Markdown Editor

### Backend

- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- OTP-based flows

---

## 📁 Project Structure

devblog-pro/
├── client/ # Frontend (React)
├── server/ # Backend (Node + Express)
└── README.md

---

## 🔑 Authentication Flow

1. User signs up using email or phone
2. OTP is sent for verification
3. Account is created only after OTP verification
4. Login returns JWT token
5. Protected routes are guarded on frontend

---

## 📊 Dashboard Metrics

- Total Blogs
- Total Views
- Total Likes
- Engagement Rate = (Likes + Comments) / Views

---

## 🧪 Key Engineering Highlights

- Cursor-based pagination (scalable)
- Optimistic updates using React Query
- Derived metrics computed on frontend
- Clean separation of concerns
- Reusable, composable components

---

## ▶️ Running Locally

### Backend

```bash
cd server
npm install
npm run dev
```
