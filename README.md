# Temporary Email Service: diSPOSa

This repository contains a minimal end-to-end Temporary Email Service (like 10MinuteMail).

Features
- Create temporary inbox addresses
- Receive inbound emails via Mailgun webhook
- Store inbox metadata and messages in Redis with TTL (auto-expire)
- Frontend (Vite + React) that polls messages every 2s and shows countdown

Folder layout
```
project/
 ├─ backend/
 │   ├─ server.js
 │   ├─ routes/
 │   ├─ controllers/
 │   ├─ utils/
 │   └─ package.json
 ├─ frontend/
 │   ├─ index.html
 │   ├─ src/
 │   └─ package.json
 ├─ .env.example
 └─ README.md
```

Quick start

1) Install Redis and run it locally (or provide a REDIS_URL pointing to hosted Redis).

2) Backend

```bash
cd backend
npm install
# Copy .env.example to .env and edit values
# e.g. MAIL_DOMAIN should be a domain you control and have configured in Mailgun
node server.js
```

Default backend listens on port 3000.

3) Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the Vite dev URL displayed (default http://localhost:5173). The frontend will talk to the backend at the URL in `VITE_API_BASE` environment variable (defaults to http://localhost:3000). You can set it by creating `.env` in `frontend` with `VITE_API_BASE=http://localhost:3000`.

Mailgun inbound setup
1. Add a route in Mailgun routes to forward inbound mail to your backend webhook URL:

   Example target URL:
   http://your-server-or-ngrok:3000/webhook/mailgun

2. In Mailgun, create a route like:
   - Expression Type: match_recipient("@YOUR_MAIL_DOMAIN")
   - Action: forward("http://your-server:3000/webhook/mailgun")

3. Make sure `MAIL_DOMAIN` in backend `.env` matches the receiving domain configured on Mailgun.

Testing flow
- Start backend and frontend.
- Click "Create Inbox" in the frontend to generate an address like `abcd1234@yourdomain.com`.
- Send email (from another account) to that address.
- Mailgun should POST the message to `/webhook/mailgun`. The message will appear in the frontend within 2s.

Notes and assumptions
- This demo assumes Mailgun will post recipient addresses that contain the local-part equal to the generated inbox ID.
- For production you must secure webhook endpoints (verify signatures), add rate-limiting, and sanitize inputs.

Next steps / improvements
- Add Mailgun signature verification
- Add optional inbox naming, attachments, HTML rendering
- Add docker-compose for Redis + backend + frontend

Backend Link: https://disposa.onrender.com
Redis Link:  https://cloud.redis.io/
