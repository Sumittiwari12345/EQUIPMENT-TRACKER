# Equipment Tracker

Simple full-stack app to manage equipment records. React frontend talks to an Express API that stores data in a local JSON file so changes persist across restarts.

## Quick start

Project layout:
- `backend/` (was `server/`) – Express API + JSON persistence
- `frontend/` (was `client/`) – React single-page UI

1. Install dependencies
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. Run the API (http://localhost:5000)
   ```bash
   cd backend
   npm start
   ```
3. Run the React frontend (http://localhost:5173 by default)
   ```bash
   cd frontend
   npm run dev
   ```
   If your API runs elsewhere, set `VITE_API_URL` before starting the dev server.

## API

- GET /api/equipment - list all equipment
- POST /api/equipment - create equipment `{ name, type, status, lastCleanedDate }`
- PUT /api/equipment/:id - update equipment
- DELETE /api/equipment/:id - remove equipment

Data is stored at `server/data/equipment.json`.

### Sample equipment list

Seeded records ship in `server/data/equipment.json` so the table is populated on first load:

- Filling Machine A1 (Machine) - Active - 2025-12-15
- Mixing Vessel B2 (Vessel) - Under Maintenance - 2025-12-10
- Storage Tank C3 (Tank) - Inactive - 2025-11-28
- Inline Mixer D4 (Mixer) - Active - 2025-12-12
- Packaging Machine E5 (Machine) - Active - 2025-12-08
- Heated Vessel F6 (Vessel) - Under Maintenance - 2025-12-05

### Fixing "Failed to fetch"

- Make sure the API is running: `cd server && npm start` (default http://localhost:5000).
- Point the frontend at the API: set `VITE_API_URL=http://localhost:5000` before `npm run dev` if your API is on a non-default host/port.
- If you changed the data file, keep valid JSON in `backend/data/equipment.json` or delete it and restart to regenerate.

## Assumptions

- In-memory IDs are fine; `crypto.randomUUID()` is used for new records.
- Basic validation only checks presence and allowed option values.
- Local JSON storage is acceptable for persistence (no DB required).

## Future improvements

- Add search, sort, and filter on the table.
- Add optimistic UI updates with better error toasts.
- Add input masking/formatting and clearer date display.
- Replace JSON file with SQLite/Postgres for concurrency safety.
"# EQUIPMENT-TRACKER" 
