# Movie Ticket Booking – MERN Monorepo

Complete movie ticket booking platform with a Node/Express backend and a React + Vite frontend located in the same repository.

## Tech Stack

- **Frontend**: React 18, React Router, Context API, Axios, Vite
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Auth**: JWT access tokens, httpOnly cookies ready, role-based guards (user/admin)
- **Other libs**: bcryptjs, express-validator, cors, dotenv, morgan

## Project Structure

```
.
├── server/          # Node + Express API
└── client/          # React SPA (Vite)
```

## Backend Setup (`server/`)

1. Install dependencies
   ```bash
   cd server
    npm install
   ```
2. Copy environment template and fill values (Mongo URL, JWT secret, client URL, etc.)
   ```bash
   cp env.example .env
   ```
   > If your OS hides files that start with `.env`, create the file manually with:
   >
   > ```
   > PORT=5000
   > MONGO_URI=mongodb://127.0.0.1:27017/movietix
   > JWT_SECRET=changeme
   > CLIENT_URL=http://localhost:5173
   > ```
3. Start the dev server
   ```bash
   npm run dev
   ```
4. Default admin creation: insert a document in the `users` collection manually (or via Mongo shell) with `role: "admin"`. Example:
   ```js
   db.users.insertOne({
     name: 'Admin',
     email: 'admin@example.com',
     password: bcrypt hash of "password",
     role: 'admin'
   })
   ```
   Or run the demo seed script (creates 5 users, movies, shows, bookings):
   ```bash
   npm run seed
   ```

### API Highlights

- `POST /api/auth/register` – creates user with hashed password.
- `POST /api/auth/login` – returns JWT + user payload.
- `GET /api/users/profile` – current user info.
- `GET /api/users/bookings` – bookings for logged user (populated show + movie).
- `POST /api/bookings` – atomic booking with seat validation & Mongo transaction.
- `GET /api/admin/stats` – admin-only metrics.
- CRUD routes for movies + shows under `/api/admin`.

## Frontend Setup (`client/`)

1. Install dependencies
   ```bash
   cd client
    npm install
   ```
2. (Optional) Create `client/.env` to override API URL.
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
3. Run the React dev server
   ```bash
   npm run dev
   ```
   The Vite dev server proxies `/api` calls to `http://localhost:5000` by default (`vite.config.js`).

### Frontend Features

- Responsive layout with reusable `Navbar`, `Footer`, `MovieCard`, `SeatSelector`, etc.
- Context-based auth state (login/register/logout, persisted in `localStorage`).
- Axios instance with interceptors to attach JWT and auto-logout on 401.
- Routing guard components (`ProtectedRoute`, `AdminRoute`).
- Booking workflow: movie list → show details → seat selection → confirmation.
- Admin panels for dashboard stats, movie CRUD, show scheduling, and booking monitoring.

## Scripts

| Location | Command        | Description                  |
| -------- | -------------- | ---------------------------- |
| server   | `npm run dev`  | Start API with nodemon       |
| server   | `npm start`    | Start API (production mode)  |
| client   | `npm run dev`  | Start Vite dev server        |
| client   | `npm run build`| Build production assets      |
| client   | `npm run preview` | Preview built frontend   |

## Notes

- Update `CLIENT_URL` and `VITE_API_URL` when deploying to match actual origins.
- Seat booking uses Mongo transactions; ensure MongoDB is running with replica set (required for transactions). For local dev you can run `mongod --replSet rs0` and initiate `rs.initiate()`.
- Remember to keep JWT secret and Mongo URI out of source control (`.env` is ignored).

