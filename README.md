# Week 2 Node Express API Assignment

## Endpoints

- `GET /api` → returns `My Week 2 API!`
- `GET /` → serves a static HTML page in browsers and returns JSON/text for API consumers
- `POST /user` → accepts JSON `{ name, email }`, responds with `Hello, [name]!`
- `GET /user/:id` → responds `User [id] profile`

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open `http://localhost:3000` in your browser.

## Notes

- Uses `.env` for `PORT`
- Includes custom middleware that logs each request
- Returns `400` for missing `name` or `email` in `POST /user`
