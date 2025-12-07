
# Plant Disease Detector — Full Stack (React + Express) Example

**What's included**
- `frontend/` — Vite + React + TypeScript app
- `backend/` — Express + TypeScript API server that calls Google GenAI (Gemini)

**Quick start (development)**
1. Install dependencies for backend:
   ```bash
   cd backend
   npm install
   ```
2. Create `.env` in `backend/` with:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
3. Start backend:
   ```bash
   npm run dev
   ```
   Backend will run at `http://localhost:4000`
4. Install dependencies for frontend:
   ```bash
   cd ../frontend
   npm install
   ```
5. Start frontend:
   ```bash
   npm run dev
   ```
   Frontend will run at `http://localhost:5173`

**Notes**
- Keep your GEMINI_API_KEY secret; the backend reads it from `process.env.GEMINI_API_KEY`.
- This example uses `@google/genai` on the backend. Confirm your environment can access Google GenAI.
