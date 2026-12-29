# Rohan Kanaujia Portfolio

My portfolio, built with the MERN stack: MongoDB, Express, React and Node.js.

**Live site:** https://rohankanaujia.vercel.app

## Features

- Projects are stored in MongoDB and served by an Express API
- Contact form that saves messages in MongoDB
- 3D background with three.js, switched off for visitors who prefer less motion
- Works on phones, and still shows the projects if the database is unavailable

## Setup

```
npm install
copy .env.example .env
npm run seed
npm run server
```

In a second terminal, run `npm run dev` and open http://localhost:5173.

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| MONGO_URI | Yes | MongoDB connection string |
| PORT | No | Local server port, 5000 by default |

## Update the site

- **Projects:** edit `data/projects.json`, put the screenshot in `public/projects`, then run `npm run seed`.
- **Skills, education and certificates:** edit `src/profile.js`.
- **Read contact messages:** run `npm run messages`.

## API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/health | Check the server and database |
| GET | /api/projects | List the projects |
| POST | /api/messages | Send a message: `name`, `email`, `message` |

## Checks

```
npm run lint
npm test
npm run build
```

## Deploy

Vercel builds the React app and runs `api/index.js` as a serverless function. Add `MONGO_URI` in the Vercel project settings, and allow access from `0.0.0.0/0` in MongoDB Atlas.
