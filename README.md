# Offline Disaster Help System

A web-based disaster management system that allows users to submit and view help requests, even when offline.

## Features

- Submit help requests with name, location, help type, and contact information
- View all submitted help requests
- Offline support via Service Worker
- Responsive design for mobile and desktop
- SQLite database for data storage

## Project Structure

```
OfflineDisasterProject/
├── backend/
│   ├── server.js       # Express server with SQLite database
│   └── disaster.db     # SQLite database file
├── public/
│   ├── index.html      # Main landing page
│   ├── form.html       # Form to submit help requests
│   ├── view.html       # Page to view all requests
│   ├── style.css       # Stylesheet
│   ├── sw.js           # Service worker for offline support
│   ├── manifest.webmanifest # PWA manifest
│   └── icons/          # App icons
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd OfflineDisasterProject
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## API Endpoints

- `POST /api/submit` - Submit a new help request
- `GET /api/requests` - Get all help requests
- `GET /api/disasters` - Get all disaster reports
- `POST /api/disasters` - Create a new disaster report

## Usage

1. Open `http://localhost:3000` in your browser
2. Click "Submit Help Request" to submit a new request
3. Click "View Requests" to see all submitted requests

## Technologies Used

- Node.js
- Express.js
- SQLite3
- HTML/CSS/JavaScript
- Service Workers (PWA)

## License

ISC