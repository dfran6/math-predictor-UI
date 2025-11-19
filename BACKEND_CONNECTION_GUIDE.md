# Backend-Frontend Connection Guide

## Overview

This guide helps troubleshoot and verify the connection between the FastAPI backend and React frontend.

## Connection Status

The **Dashboard** now displays a real-time connection status indicator that shows:

- **Connected** (green): Backend is running and responding
- **Disconnected** (red): Backend is not accessible
- **Checking** (yellow): Verifying connection status

## Backend Setup

### Prerequisites

- Python 3.10+
- FastAPI installed
- All dependencies from `requirements.txt` installed

### Starting the Backend

From the `backend/` directory:

```bash
# Using uvicorn directly
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Or using Python module
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Backend Verification

Once running, verify the backend is working:

```bash
# Test the root endpoint
curl http://localhost:8000/

# Expected response:
# {
#   "message": "Sports Betting Prediction API",
#   "version": "1.0.0",
#   "endpoints": ["/predict", "/upload-data", "/backtest", "/experiments", "/save-experiment"]
# }
```

Or open in browser: http://localhost:8000/docs (FastAPI Swagger docs)

## Frontend Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- All dependencies from `package.json` installed

### Environment Configuration

The frontend uses the `.env` file to configure the backend API URL:

```dotenv
# .env
VITE_API_URL=http://localhost:8000
```

**For production**, update this to your deployed backend URL:

```dotenv
VITE_API_URL=https://api.yourdomain.com
```

### Starting the Frontend

From the root directory:

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The frontend will be available at: http://localhost:5173

## API Endpoints

The backend exposes the following endpoints:

### 1. **Prediction** - `POST /predict`

Generates probability predictions for all three outcomes.

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "home_goals_avg": 1.5,
    "away_goals_avg": 1.2,
    "home_win_rate": 0.55,
    "away_win_rate": 0.45,
    "odds_home": 2.0,
    "odds_draw": 3.5,
    "odds_away": 3.8,
    "bankroll": 1000,
    "kelly_fraction": 0.5
  }'
```

### 2. **Health Check** - `GET /`

Verifies backend is running.

```bash
curl http://localhost:8000/
```

### 3. **Data Upload** - `POST /upload-data`

Uploads CSV file for backtesting.

### 4. **Backtest** - `POST /backtest`

Runs backtest on uploaded data.

### 5. **Experiments** - `GET /experiments`

Retrieves saved experiments.

### 6. **Save Experiment** - `POST /save-experiment`

Saves experiment results.

## Troubleshooting

### Issue: "Cannot GET /predict" or API returns 404

**Cause**: Backend is not running or API URL is incorrect.

**Solution**:

1. Verify backend is running:
   ```bash
   curl http://localhost:8000/
   ```
2. Check `VITE_API_URL` in `.env` file
3. Check browser console for error messages (F12 → Console tab)

### Issue: "CORS error" or "No 'Access-Control-Allow-Origin' header"

**Cause**: CORS (Cross-Origin Resource Sharing) not properly configured.

**Solution**:

1. Verify CORS is enabled in `backend/app/main.py`:
   ```python
   app.add_middleware(
       CORSMiddleware,
       allow_origins=["*"],  # For development
       allow_credentials=True,
       allow_methods=["*"],
       allow_headers=["*"],
   )
   ```
2. For production, update `allow_origins` to specific domains:
   ```python
   allow_origins=["https://yourdomain.com", "https://www.yourdomain.com"],
   ```

### Issue: "Connection refused" or "econnrefused"

**Cause**: Backend server is not running or listening on wrong port.

**Solution**:

1. Ensure backend is running on port 8000:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```
2. Check if port 8000 is already in use:

   ```bash
   # Windows
   netstat -ano | findstr :8000

   # Mac/Linux
   lsof -i :8000
   ```

3. If port is in use, kill the process or use different port

### Issue: Dashboard shows "Backend Disconnected"

**Cause**: Connection check failed.

**Solution**:

1. Open browser console (F12)
2. Check for specific error messages
3. Verify backend URL in console output
4. Manually test: `curl http://localhost:8000/`
5. Check firewall settings if backend is on different machine

### Issue: Response shows NaN values

**Cause**: API response format doesn't match frontend expectations.

**Solution**:

1. Verify all backend engines return tuples with 3 values (home, draw, away)
2. Check `PredictionResponse` schema in `backend/app/schemas.py`
3. Ensure frontend types match backend response in `src/lib/api.ts`
4. Clear browser cache and localStorage: `localStorage.clear()`

## Debug Mode

### Enable Backend Debug Logging

Add to `backend/app/main.py`:

```python
import logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

# In endpoint:
logger.debug(f"Request data: {request}")
logger.debug(f"Prediction result: {result}")
```

### Enable Frontend Debug Logging

The `src/lib/api.ts` now includes request/response logging. Check browser console (F12 → Console tab) to see:

- API Base URL being used
- All requests and responses
- Detailed error messages

## Network Configuration

### For Local Development

- Backend: `http://localhost:8000`
- Frontend: `http://localhost:5173`

### For Production

- Backend: `https://api.yourdomain.com`
- Frontend: `https://yourdomain.com`

Update `.env` accordingly.

### For Docker/Container Deployment

Use container network names or bridge to host machine:

- Backend: `http://backend-container:8000`
- Frontend: Points to container or external URL

## Testing Checklist

- [ ] Backend starts without errors
- [ ] `curl http://localhost:8000/` returns JSON
- [ ] Dashboard shows "Backend Connected"
- [ ] Can submit prediction form
- [ ] Results display with correct values
- [ ] Can upload CSV file
- [ ] Can run backtest
- [ ] Can save experiments

## Performance Tips

1. **Reduce API calls**: Cached predictions are stored in localStorage
2. **Optimize timeouts**: Default is 10 seconds in `src/lib/api.ts`
3. **Monitor network**: Use browser DevTools (F12 → Network tab)
4. **Database**: For production, replace in-memory storage with real database

## Support

If issues persist:

1. Check browser console for JavaScript errors
2. Check backend logs for Python errors
3. Verify environment variables are correctly set
4. Ensure no firewall/antivirus is blocking connections
5. Try accessing backend directly in browser: http://localhost:8000/docs
