# BALOON — DhobiPay / WashSlot spec (25 Dec 2026)
Problem: PG/hostel shared laundry — queues, cash, misuse, no accountability.
Solution: pay-per-use unlock. Scan machine QR → pick minutes → mock UPI (simulation, labelled; Razorpay test-mode ready) → signed single-use token → device unlocks, countdown, auto-lock → unused minutes refunded. Operator dashboard: revenue, utilisation, audit.
Requirements: anti-replay nonce, token expiry, tamper-evident HMAC, audit log, refund math whole rupees, honest simulation labels, mobile-first.
Deadline 30 Dec 10:00 IST: deck ≤10 slides, 3–5 min video, repo. Submit only Pintu go by 29 Dec eve.
Out: real hardware, real money.