# CampusChat

CampusChat is a real-time campus-network chat app built with React, Tailwind CSS, Node.js, Express, and Socket.IO.

Users pass an IP-based access check, enter a unique nickname, and join one global chat room. There is no database, no registration, no file sharing, and no message persistence beyond the last 100 messages held in memory while the backend is running.

## Project Structure

```text
backend/
  access.js
  package.json
  server.js
  socket.js
  users.js
frontend/
  src/
    components/
    pages/
    App.jsx
    main.jsx
    socket.js
    styles.css
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
```

## Run Locally

Install dependencies in both folders:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` on the laptop.

## Use On Phone

Keep the backend and frontend running on the laptop, then open the frontend using the laptop's Wi-Fi/LAN IP address from the phone:

```text
http://YOUR_LAPTOP_IP:5173
```

Example:

```text
http://192.168.1.25:5173
```

The frontend automatically connects to:

```text
http://YOUR_LAPTOP_IP:4000
```

Both devices must be on the same Wi-Fi network. Local private network IPs such as `192.168.x.x`, `10.x.x.x`, and `172.16.x.x` are allowed for demo testing by default.

For local demo testing, localhost is allowed by default. To require only configured campus IP prefixes, run the backend with:

```bash
ALLOW_LOCAL_DEMO=false npm start
```

## Campus IP Configuration

Approved campus IP prefixes are defined in `backend/access.js`:

```javascript
const ALLOWED_IPS = ["103.12.44.", "49.205.10.", "117.220.5."];
```

This is a project assumption for demonstration. In real deployments, IP-based campus detection is not a perfect security mechanism.
