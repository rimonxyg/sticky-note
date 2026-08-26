# Project Context: "StickyTask" — Installable Sticky Note Task App

## What this is
A minimal, fast, sticky-note-style task/deadline tracker. It must be a **PWA (Progressive Web App)** so it can be installed on Android straight from Chrome ("Add to Home screen" / "Install app"), and it must be **hosted on Vercel**.

## Why (the real problem being solved)
The user forgets deadlines, exam dates, and upcoming tasks. They need something they open in 2 seconds, glance at, add a task to, and swipe/tick away once done — no accounts, no friction, no bloated to-do app.

## Core product requirements
1. **Add a task** — text + optional deadline (date, optionally time).
2. **See tasks as sticky notes** — simple card/note UI, mobile-first, one-hand usable.
3. **Mark done → task disappears** — completing a task removes it entirely (no "completed" archive needed for v1).
4. **Sorted by urgency** — soonest deadline first; tasks with no deadline go to the bottom (or top — decide in implementation, keep consistent).
5. **Visual urgency cue** — e.g. overdue = red, due today/tomorrow = orange/yellow, later = neutral.
6. **Installable on Android via Chrome** — needs a valid `manifest.json`, icons, and a service worker so Chrome offers "Add to Home screen" and it opens like a standalone app (no browser chrome).
7. **Data persistence** — tasks must survive closing the app and reopening. For v1, **local device storage only** (localStorage or IndexedDB). No backend, no login, no sync — keep it dead simple.
8. **Works offline** — since it's a PWA, opening it without internet should still show existing tasks.

## Explicit non-goals for v1 (do NOT build these yet)
- No user accounts / login / cloud sync.
- No multi-device sync.
- No categories, tags, projects, subtasks, recurring tasks.
- No notifications/reminders (push notifications on PWA + Android Chrome are unreliable/complex — this is a v2 idea only, not required now).
- No dark/light theme toggle (pick one clean look for v1).

## Tech direction (suggested, adjust if needed)
- **Next.js** (App Router) — plays natively with Vercel, zero-config deploy.
- Plain CSS or Tailwind for styling — keep it lightweight, sticky-note aesthetic (soft shadows, slight rotation on cards, warm note colors).
- `localStorage` via a small custom hook for persistence (simplest possible v1 — no IndexedDB complexity needed unless task volume becomes large).
- `next-pwa` (or a manual manifest + service worker) for installability.
- Deploy target: Vercel (connect GitHub repo → auto-deploy on push).

## Working rule — always check `tasks.md` first
Before doing any work in a session, open `tasks.md` and check which boxes are already ticked. Continue from the first unchecked item — do not restart from Phase 0 or redo finished work. As each item is completed, mark it done (`[x]`) in `tasks.md` immediately, not at the end of the session. This way, if work gets interrupted for any reason (power cut, closed session, etc.) and picks up later — even in a fresh session — `tasks.md` is the single source of truth for exactly where things stand, and work resumes from there instead of starting over.

## Deferred / "later" ideas — DO NOT implement now, just keep in mind
The user asked about eventually:
- Syncing/showing tasks in **Samsung Notes** (Galaxy S25 Ultra).
- Showing tasks/reminders on a **Huawei Watch Fit 7**.

Be transparent: neither Samsung Notes nor Huawei Watch Fit has an open, simple public API for a random third-party web app to push notes/tasks into. These would likely require completely different approaches (e.g. calendar-based tricks, Tasker-style automation, or native companion apps) and are realistically hard or not directly possible. This is explicitly **out of scope for v1** — revisit only after the core app works.

## Definition of done for v1
User can, on their Android phone, open Chrome → install the app to home screen → open it like a normal app → add a task with a deadline → see it listed as a sticky note sorted by urgency → mark it done → it disappears → close and reopen the app → previously added (not-done) tasks are still there → works with no internet connection.