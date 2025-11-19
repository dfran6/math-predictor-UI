# Sports Betting Prediction Dashboard

Full-stack application for sports betting predictions using hybrid mathematical models combining statistical analysis and fuzzy logic.

## 🎯 Project Overview

This system supports a bachelor's project in mathematics focused on sports betting prediction. It implements a hybrid approach combining:

1. **Statistical probability estimator** (p_stat) - Classical statistical methods for win probability
2. **Fuzzy logic probability estimator** (p_fuzzy) - Sugeno-type fuzzy inference system
3. **Hybrid probability** (p_hybrid) - Combined prediction from both models
4. **Kelly Criterion** - Optimal stake sizing based on edge and bankroll

## 🏗️ Architecture

### Frontend (React + Tailwind)
Clean, minimal UI for researchers to:
- Generate predictions for individual matches
- Upload historical datasets
- Run backtests
- Track experiments and results
- Visualize performance metrics

### Backend (FastAPI)
RESTful API providing:
- Prediction endpoints
- Data upload and processing
- Backtesting engine
- Experiment tracking

## 🚀 Quick Start

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API endpoint:**
   Create `.env` file (use `.env.example` as template):
   ```env
   VITE_API_URL=http://localhost:8000
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Access the app:**
   Open http://localhost:8080

### Backend Setup

1. **Navigate to backend:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the server:**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

5. **Access API docs:**
   - Swagger UI: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc

## 📊 Features

### Dashboard Page
- View latest prediction results
- Monitor key metrics (statistical, fuzzy, hybrid probabilities)
- Recommended Kelly stake visualization
- Historical performance trends

### Predict Page
- Input match statistics (goals avg, win rates)
- Enter market odds (home/draw/away)
- Set bankroll and Kelly fraction
- Generate instant predictions

### Backtest Page
- Upload CSV datasets
- Run historical simulations
- View ROI and performance metrics
- Equity curve visualization
- Win/loss analysis

### Upload Data Page
- CSV file upload interface
- Dataset format validation
- Track uploaded files

### Experiments Page
- Record backtest results
- Compare model versions
- Track parameter changes
- Historical experiment log

## 🧮 Implementing Your Mathematics

The backend provides placeholder implementations in `/backend/app/core/`:

### 1. Fuzzy Logic Engine
**File:** `fuzzy_engine.py`

Implement your Sugeno-type fuzzy system:
```python
def calculate_probability(home_goals_avg, away_goals_avg, odds_home, odds_draw, odds_away):
    # TODO: Insert your fuzzy logic implementation
    # 1. Fuzzification (define membership functions)
    # 2. Rule evaluation (your fuzzy rule base)
    # 3. Sugeno inference
    # 4. Return crisp output
    pass
```

### 2. Statistical Engine
**File:** `stat_engine.py`

Implement your statistical model:
```python
def calculate_probability(home_goals_avg, away_goals_avg, home_win_rate, away_win_rate):
    # TODO: Insert your statistical model
    # Suggestions:
    # - Poisson distribution
    # - Elo ratings
    # - Dixon-Coles model
    pass
```

### 3. Hybrid Engine
**File:** `hybrid_engine.py`

Define combination strategy:
```python
def combine_probabilities(p_stat, p_fuzzy):
    # TODO: Insert your hybrid combination method
    # Weighted average? Adaptive weighting? Ensemble?
    pass
```

### 4. Backtesting Engine
**File:** `backtester.py`

Implement historical simulation:
```python
def run_backtest(data_path, initial_bankroll):
    # TODO: Insert your backtesting logic
    # 1. Load CSV data
    # 2. For each match: predict, calculate stake, simulate outcome
    # 3. Track equity curve
    # 4. Return performance metrics
    pass
```

## 📁 Project Structure

```
/
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Main pages
│   │   ├── lib/            # API client
│   │   └── index.css       # Design system
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── main.py         # FastAPI app & endpoints
│   │   ├── schemas.py      # Pydantic models
│   │   └── core/           # Mathematical engines
│   │       ├── fuzzy_engine.py
│   │       ├── stat_engine.py
│   │       ├── hybrid_engine.py
│   │       ├── kelly.py
│   │       └── backtester.py
│   └── requirements.txt
│
├── README.md
└── .env
```

## 🧪 Testing Your Models

1. **Unit test individual engines** before integration
2. **Use `/predict` endpoint** to test single predictions
3. **Upload small CSV** to test backtesting logic
4. **Compare results** with manual calculations
5. **Iterate and refine** mathematical models

## 📝 CSV Data Format

Upload CSV files with these columns:

```csv
home_goals_avg,away_goals_avg,home_win_rate,away_win_rate,odds_home,odds_draw,odds_away,outcome
1.5,1.2,0.55,0.45,2.0,3.5,3.8,1
1.8,1.0,0.62,0.38,1.8,3.2,4.5,1
...
```

Where `outcome`: 1 = home win, 0 = draw or away win

## 🔧 Technology Stack

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- Axios
- Chart.js (for visualizations)
- shadcn/ui components

**Backend:**
- Python 3.11+
- FastAPI
- Pydantic
- Uvicorn

## 🚢 Deployment

### Frontend
```bash
npm run build
# Deploy dist/ folder to your hosting service
```

### Backend (Docker)
```bash
cd backend
docker build -t betting-api .
docker run -p 8000:8000 betting-api
```

## 📚 Research Notes

This project is designed for academic research in mathematical sports betting prediction. Key areas of focus:

- **Fuzzy Logic:** Handling uncertainty in sports outcomes
- **Statistical Modeling:** Classical probability estimation
- **Hybrid Methods:** Combining multiple prediction approaches
- **Kelly Criterion:** Optimal bankroll management
- **Backtesting:** Validating models on historical data

## 🤝 Contributing

This is an academic project. To extend:

1. Implement mathematical models in backend core engines
2. Add new features (e.g., live odds integration)
3. Enhance visualizations
4. Add database for persistent storage
5. Implement more sophisticated backtesting metrics

## 📄 License

Academic research project - for educational purposes only.

## 🎓 Academic Context

This system is built for a bachelor's thesis in mathematics focusing on:
- Application of fuzzy logic in sports prediction
- Comparison of statistical vs. fuzzy approaches
- Optimal bet sizing using Kelly criterion
- Performance evaluation through rigorous backtesting

**Important:** This is a research tool. Always gamble responsibly.

## 🆘 Support

For issues or questions:
1. Check API documentation at `/docs`
2. Review placeholder implementations in `/backend/app/core/`
3. Validate CSV format matches expected structure
4. Ensure backend is running before using frontend
