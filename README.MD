# Tournament Registration & Leaderboard System

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## Setup

1. Clone the repository

```bash
git clone <repo-url>
cd playstack-backend-assignment
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

4. Run

```bash
npm run dev
```

## API Endpoints

### Player
- POST `/api/player`

### Tournament
- POST `/api/tournaments`
- POST `/api/tournaments/:id/register`
- POST `/api/tournaments/:id/score`
- GET `/api/tournaments/:id/leaderboard`
- GET `/api/tournaments/:id/player/:playerId`