
# Kindora – Social Development Events Platform

Kindora is a web-based platform that helps people discover and participate in social development events and community activities.

## Features

- Responsive homepage with a clean user interface.
- Browse upcoming social development events.
- View detailed information about individual events.
- Create new events with title, description, category, image, location, and date.
- Store event information in MongoDB.
- Dynamic event details using Next.js and Express.js.
- Upcoming events are displayed from the backend API.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- DaisyUI
- Node.js
- Express.js
- MongoDB

## Run Locally

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
npm run dev
```

Create a `.env` file inside the server folder and add your MongoDB connection URI:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

## Project Status

Core event creation, upcoming event listing, and event details functionality are implemented.
