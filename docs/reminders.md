# Reminders — Carrier Journal

## Phase 1: Telegram (recommended first)

Use a Telegram bot + cron on the nexus VPS to send lightweight check-ins:

```txt
Mailwalker check-in:
Drink water. Log it when you can.

Open: https://carrier.stepweaver.dev/field
```

Why Telegram first:

- Works without installing a PWA or granting web push on iPhone
- Fits existing nexus / Hermes automation patterns
- Reliable when the phone browser is closed

Suggested cron windows (local time):

- Mid-route hydration nudge
- Post-route debrief reminder (evening)

## Phase 2: PWA push (later)

1. Add `icon-192.png` and `icon-512.png` under `public/`
2. User adds app to Home Screen (required on iOS for web push)
3. Implement service worker + push subscription storage
4. Keep Telegram as fallback

Do not block Route Mode on push notifications.
