# WashSlot — PG Laundry Pay-Per-Use (BALOON 2026)
Scan machine QR → pick minutes → pay UPI → signed single-use token unlocks machine → countdown → auto-lock → unused minutes refunded. Operator dashboard: revenue, utilisation, audit log.
**Honest scope:** hackathon simulation. Mock UPI labelled in UI; device is a simulation panel; production path is Razorpay UPI webhook + ESP32/relay controller verifying the same signed token.
## Run
`npm test` (6/6) • Deploy: Vercel static `public/` + `api/session.js`
## Security
HMAC-SHA256 signed token, expiry, nonce anti-replay (409 on reuse), timing-safe verify.
## Economics (estimates, validate in pilot)
₹2/min × 30 min = ₹60/load vs ₹80–120 outside laundry (assumption to validate). Operator revenue per machine visible daily; no monthly commitment for residents.
