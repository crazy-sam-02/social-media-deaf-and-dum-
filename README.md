# DeafAssist - Accessible Communication Platform

A mobile-first accessible communication application designed for deaf and hard-of-hearing users. Features real-time translated chat, video calls with live captions, and geolocation-based discovery.

## Features
- **Accessible UI**: High contrast, large fonts, and clear navigation.
- **Authentication**: Secure Login/Register with JWT.
- **Real-Time Chat**: Socket.IO powered chat with auto-translation.
- **Video Calling**: WebRTC-based 1-on-1 video calls.
- **Live Captions**: Real-time Speech-to-Text translated via Gemini API logic.
- **Discovery**: Find nearby users using Geolocation.

## Tech Stack
- **Frontend**: React (Vite), TailwindCSS, Socket.IO Client, Simple-Peer.
- **Backend**: Node.js, Express, MongoDB, Socket.IO, Google Gemini API.

## Prerequisites
1. **Node.js**: Installed.
2. **MongoDB**: Installed and running locally on port 27017.
3. **Gemini API Key**: You need a Google Cloud Gemini API Key.

## Application Structure
- `Frontend/`: React Application.
- `Backend/`: Express Server.

## Setup Instructions

### 1. Database
Make sure MongoDB is running locally:
```bash
mongod
```

### 2. Backend Setup
1. Navigate to Backend:
   ```bash
   cd Backend
   ```
2. Install Dependencies (already done):
   ```bash
   npm install
   ```
3. Configure Environment:
   - Open `Backend/.env`
   - Replace `YOUR_GEMINI_API_KEY` with your actual key.
4. Start Server:
   ```bash
   npm run start
   ```
   (Server runs on http://localhost:5000)

### 3. Frontend Setup
1. Navigate to Frontend:
   ```bash
   cd Frontend
   ```
2. Install Dependencies (already done):
   ```bash
   npm install
   ```
3. Start Development Server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173 on your mobile or desktop browser.

## usage
- Register two accounts (e.g., User A (English) and User B (Tamil)).
- Enable Location access when prompted on the Dashboard.
- User A will see User B in "Nearby People".
- Click "Chat" to text or "Call" to video call.
- During a call, speak clearly. The text will appear on the other user's screen translated to their language.
