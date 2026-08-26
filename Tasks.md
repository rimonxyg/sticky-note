# Build Plan: StickyTask (segmented for step-by-step execution)

> Read `context.md` first for the full picture. Work through these tasks in order. Each task should be small enough to finish and verify before moving to the next. Do not jump ahead to "Deferred" items.

---

## Phase 0 — Project setup
- [x] Init a Next.js (App Router) project.
- [ ] Set up GitHub repo and connect it to Vercel for auto-deploy on push.
- [ ] Confirm a basic "Hello World" page deploys successfully to a live Vercel URL.

## Phase 1 — Data model & storage
- [ ] Define a Task shape: `{ id, text, deadline (nullable date/time), createdAt }`.
- [ ] Build a small storage utility/hook to read/write an array of Tasks to `localStorage`.
- [ ] Handle the empty state (no tasks yet) and corrupted/missing localStorage data gracefully.

## Phase 2 — Add Task UI
- [ ] Build a simple form: text input for the task + optional date/time picker for deadline.
- [ ] On submit: create a new Task, save to storage, clear the form.
- [ ] Basic validation: don't allow adding an empty task.

## Phase 3 — Task List / Sticky Note Display
- [ ] Render all tasks as sticky-note-style cards (title + deadline shown clearly).
- [ ] Sort tasks by soonest deadline first; tasks with no deadline placed at the bottom.
- [ ] Style pass: soft shadow, note-like color, slight random rotation per card for a "sticky note board" feel, mobile-first sizing.

## Phase 4 — Complete/Remove Task
- [ ] Add a "done" action per card (checkbox, tap, or swipe).
- [ ] On complete: remove the task from storage and from the UI immediately.
- [ ] (Optional, nice-to-have, not required) small satisfying animation on removal.

## Phase 5 — Urgency Visual Cues
- [ ] Overdue tasks (deadline passed) get a distinct visual treatment (e.g. red border/tag).
- [ ] Due today/tomorrow get a warning treatment (e.g. orange/yellow).
- [ ] Everything else stays neutral.

## Phase 6 — PWA / Installability
- [ ] Add `manifest.json` (app name, short name, theme color, background color, icons at required sizes, `display: standalone`).
- [ ] Generate app icons (simple sticky-note icon at needed sizes).
- [ ] Add a service worker (via `next-pwa` or manual) so the app is installable and works offline with cached shell + last-loaded data.
- [ ] Verify in Chrome on Android: visiting the Vercel URL shows "Install app" / "Add to Home screen", and installed app opens full-screen without browser UI.

## Phase 7 — Offline & Persistence Verification
- [ ] Turn off internet on the phone, open the installed app, confirm existing tasks still show.
- [ ] Add a task while offline, close app, reopen — confirm it's still there.
- [ ] Force-close and relaunch app after a device restart — confirm data persists (localStorage should survive this on Android Chrome-installed PWAs).

## Phase 8 — Polish
- [ ] Final responsive check on a real phone screen size (test at S25 Ultra resolution if possible).
- [ ] Empty state message when there are zero tasks ("Nothing due — you're all caught up").
- [ ] Make sure text doesn't overflow sticky note cards for long task names.

## Phase 9 — Deploy & Handoff
- [ ] Final deploy to Vercel production URL.
- [ ] Confirm production URL (not just localhost) is what gets installed to home screen.
- [ ] Share the final installable link.

---

## Deferred — do not build yet, just log as future ideas
- [ ] Push notifications / reminders before deadline.
- [ ] Any Samsung Notes integration (Galaxy S25 Ultra) — needs separate research, no simple API exists.
- [ ] Any Huawei Watch Fit 7 integration — needs separate research, no simple API exists.
- [ ] Multi-device sync / accounts / backend.