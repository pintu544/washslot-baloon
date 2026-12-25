# WashSlot deck (10 slides)
1 Title: WashSlot — PG laundry, pay only for minutes you use. Team Tech Bro.
2 Problem: queues, cash, misuse, no accountability in PG/hostel laundry.
3 Insight: residents want flexible access without monthly commitment (validate quotes in pilot).
4 Solution flow: QR → minutes → UPI → signed token → unlock → auto-lock → refund unused.
5 Demo screenshots: resident / device / operator.
6 Architecture: web app, token API (HMAC+nonce), device controller (ESP32+relay prod), Razorpay webhook prod.
7 Security: single-use nonce anti-replay, expiry, audit log, tamper rejection.
8 Economics: ₹2/min, ₹60/30min estimate, operator revenue/utilisation dashboard. Label estimates.
9 Roadmap/pilot: 1 PG pilot, real relay, Razorpay live, queue booking, maintenance alerts.
10 Ask/close: pilot partner + BALOON support. Honest simulation disclosure.
