# System Architecture Overview

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + TypeScript)           │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Predict    │  │   Backtest   │  │   Upload     │      │
│  │     Page     │  │     Page     │  │     Page     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│          │                │                 │                │
│          └────────────────┴─────────────────┘                │
│                          │                                   │
│                    API Client (Axios)                       │
│                          │                                   │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    HTTP JSON (REST)
                           │
┌──────────────────────────┼──────────────────────────────────┐
│                          ▼                                   │
│              BACKEND (FastAPI + Python)                     │
│                                                              │
│  ┌────────────────────────────────────────────────┐        │
│  │             API Layer (main.py)                │        │
│  │  • POST /predict                               │        │
│  │  • POST /upload-data                           │        │
│  │  • POST /backtest                              │        │
│  │  • GET /experiments                            │        │
│  │  • POST /save-experiment                       │        │
│  └────────────────────────────────────────────────┘        │
│                          │                                   │
│  ┌────────────────────────────────────────────────┐        │
│  │     Business Logic Layer (core engines)        │        │
│  │                                                 │        │
│  │  ┌─────────────┐  ┌──────────────┐            │        │
│  │  │  Statistical│  │    Fuzzy     │            │        │
│  │  │   Engine    │  │    Logic     │            │        │
│  │  │ (Poisson)   │  │  (Sugeno)    │            │        │
│  │  └─────────────┘  └──────────────┘            │        │
│  │         │                │                     │        │
│  │         └────┬───────────┘                     │        │
│  │              │                                 │        │
│  │         ┌────▼──────────┐                      │        │
│  │         │  Hybrid Engine│ (Combination)        │        │
│  │         └────┬──────────┘                      │        │
│  │              │                                 │        │
│  │         ┌────▼──────────┐                      │        │
│  │         │ Kelly Criterion│ (Stake Calc)       │        │
│  │         └───────────────┘                      │        │
│  │                                                 │        │
│  │  ┌──────────────────────────┐                 │        │
│  │  │    Backtester            │                 │        │
│  │  │ (Orchestrates all above)  │                 │        │
│  │  └──────────────────────────┘                 │        │
│  └────────────────────────────────────────────────┘        │
│                          │                                   │
│  ┌────────────────────────────────────────────────┐        │
│  │         Data Layer (schemas.py)                │        │
│  │  • Pydantic models for validation              │        │
│  │  • Type hints and documentation                │        │
│  │  • Example data for testing                    │        │
│  └────────────────────────────────────────────────┘        │
│                          │                                   │
│  ┌────────────────────────────────────────────────┐        │
│  │      File I/O Layer (data/)                    │        │
│  │  • CSV parsing and validation                  │        │
│  │  • In-memory experiment storage                │        │
│  └────────────────────────────────────────────────┘        │
└──────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### Prediction Flow

```
┌─────────────────────────┐
│  User Input (Match Data)│
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  PredictionRequest Validation           │
│  • Check probability bounds (0-1)       │
│  • Check odds bounds (>1)               │
│  • Verify bankroll > 0                  │
└────────────┬────────────────────────────┘
             │
             ├─────────────────────────────────┐
             │                                 │
             ▼                                 ▼
    ┌──────────────────┐          ┌──────────────────┐
    │ Statistical Model│          │ Fuzzy Logic Model│
    │ (Poisson)        │          │ (Sugeno)         │
    │ Input:           │          │ Input:           │
    │ - Goals avg      │          │ - Goals avg      │
    │ - Win rates      │          │ - Implied prob   │
    │ Output: p_stat   │          │ Output: p_fuzzy  │
    └────────┬─────────┘          └────────┬─────────┘
             │                             │
             └──────────────┬──────────────┘
                            │
                            ▼
                  ┌──────────────────────┐
                  │ Hybrid Combination   │
                  │ (Weighted Average)   │
                  │ Output: p_hybrid     │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │ Kelly Criterion      │
                  │ Input: p_hybrid, odds│
                  │ Output: stake amount │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │ PredictionResponse   │
                  │ Return to Frontend   │
                  └──────────────────────┘
```

### Backtest Flow

```
┌──────────────────┐
│ CSV File Upload  │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────┐
│ File Validation          │
│ • Type: .csv only        │
│ • Size: max 50MB         │
│ • Encoding: UTF-8        │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ CSV Parsing              │
│ For each row:            │
└────────┬─────────────────┘
         │
         ├─ Parse match data
         │
         ├─ Validate columns
         │
         ├─ Generate predictions ──┐
         │   (stat/fuzzy/hybrid)   │
         │                          ├─→ Calculate Kelly stake
         ├─ Apply to all matches   │
         │                         │
         └─ Track results ◄────────┘
              │
              ├─ Stake amount
              ├─ Actual outcome
              ├─ Profit/Loss
              └─ Running bankroll
                      │
                      ▼
         ┌──────────────────────────┐
         │ Calculate Metrics        │
         │ • Total bets placed      │
         │ • Winning/losing count   │
         │ • ROI percentage         │
         │ • Equity curve points    │
         └────────┬─────────────────┘
                  │
                  ▼
         ┌──────────────────────────┐
         │ BacktestResponse         │
         │ Return to Frontend       │
         └──────────────────────────┘
```

---

## 🔄 Component Interaction

### Statistical Engine Interaction

```
stat_engine.calculate_probability()
    │
    ├─ Input: home_goals_avg, away_goals_avg, home_win_rate, away_win_rate
    │
    ├─ Bounds Check
    │   ├─ Home goals: max(0.1, min(goals, 5.0))
    │   ├─ Away goals: max(0.1, min(goals, 5.0))
    │   └─ Win rates: max(0.01, min(rate, 0.99))
    │
    ├─ Apply Home Advantage
    │   └─ λ_home = goals × 1.15
    │
    ├─ Poisson Calculation (6 levels)
    │   ├─ For h=0 to 5:
    │   │   ├─ P(home=h) = e^(-λ_home) × λ_home^h / h!
    │   │   └─ P(away<h) = sum of P(away=0..h-1)
    │   └─ P_poisson = sum(P_home[h] × P_away<h[h])
    │
    ├─ Blend with Historical (60-40 split)
    │   └─ P_model = 0.6 × P_poisson + 0.4 × home_win_rate
    │
    ├─ Market Regression (regress toward 50%)
    │   └─ P_final = 0.7 × P_model + 0.3 × 0.5
    │
    └─ Output: probability (0.0-1.0)
```

### Fuzzy Engine Interaction

```
fuzzy_engine.calculate_probability()
    │
    ├─ Input: home_goals_avg, away_goals_avg, odds_home, odds_draw, odds_away
    │
    ├─ 1. Fuzzification
    │   │
    │   ├─ Calculate Implied Probability
    │   │   └─ P_impl = (1/odds_home) / Σ(1/odds)
    │   │
    │   ├─ Triangular Membership for home_goals
    │   │   ├─ μ_low = triangular(value, 0.0, 0.5, 1.5)
    │   │   ├─ μ_medium = triangular(value, 1.0, 1.5, 2.5)
    │   │   └─ μ_high = triangular(value, 2.0, 3.0, 5.0)
    │   │
    │   ├─ Triangular Membership for away_goals (same as above)
    │   │
    │   └─ Triangular Membership for implied probability
    │       ├─ μ_low = triangular(P_impl, 0.0, 0.25, 0.45)
    │       ├─ μ_med = triangular(P_impl, 0.35, 0.50, 0.65)
    │       └─ μ_high = triangular(P_impl, 0.55, 0.75, 1.0)
    │
    ├─ 2. Rule Evaluation
    │   │
    │   ├─ Rule 1: home_high ∧ away_low → very_strong (0.85)
    │   │   └─ strength = min(μ_home_high, μ_away_low)
    │   │
    │   ├─ Rule 2: home_high ∧ away_med → strong (0.70)
    │   │   └─ strength = max(...) of relevant combinations
    │   │
    │   ├─ Rule 3: home_med → medium (0.50)
    │   ├─ Rule 4: away_high → low (0.30)
    │   └─ Rule 5: away_high ∧ home_low → very_low (0.15)
    │
    ├─ 3. Defuzzification (Weighted Average)
    │   └─ P = Σ(strength[i] × output[i]) / Σ(strength)
    │
    └─ Output: probability (0.0-1.0)
```

### Hybrid Engine Interaction

```
hybrid_engine.combine_probabilities()
    │
    ├─ Input: p_stat, p_fuzzy, stat_confidence=0.5, fuzzy_confidence=0.5
    │
    ├─ Normalize Inputs
    │   ├─ p_stat = max(0, min(p_stat, 1.0))
    │   └─ p_fuzzy = max(0, min(p_fuzzy, 1.0))
    │
    ├─ Calculate Weights
    │   ├─ total_confidence = stat_confidence + fuzzy_confidence
    │   ├─ w_stat = stat_confidence / total_confidence
    │   └─ w_fuzzy = fuzzy_confidence / total_confidence
    │
    ├─ Weighted Average
    │   └─ p_hybrid = w_stat × p_stat + w_fuzzy × p_fuzzy
    │
    └─ Output: probability (0.0-1.0)
```

### Kelly Calculator Interaction

```
kelly.calculate_stake()
    │
    ├─ Input: probability, odds, bankroll, kelly_fraction=0.5
    │
    ├─ Validate Inputs
    │   ├─ probability: must be 0 < p < 1
    │   └─ odds: must be > 1
    │
    ├─ Calculate Full Kelly
    │   ├─ b = odds - 1
    │   ├─ q = 1 - probability
    │   └─ f_full = (probability × b - q) / b
    │
    ├─ Apply Fractional Multiplier
    │   └─ f_frac = max(0, f_full × kelly_fraction)
    │
    ├─ Apply Bankroll Cap
    │   └─ f_capped = min(f_frac, 0.05)  # Max 5%
    │
    ├─ Calculate Stake Amount
    │   └─ stake = bankroll × f_capped
    │
    └─ Output: (kelly_fraction_capped, stake_amount)
```

---

## 📦 Module Dependencies

```
main.py (API Layer)
    ├─ imports → schemas.py (Pydantic models)
    │
    └─ imports → app.core.*
        ├─ kelly.py (Kelly Criterion)
        │   └─ depends on: math, built-ins
        │
        ├─ stat_engine.py (Statistical Model)
        │   ├─ depends on: math, built-ins
        │   └─ used by: backtester.py
        │
        ├─ fuzzy_engine.py (Fuzzy Logic)
        │   └─ depends on: built-ins
        │       └─ used by: backtester.py
        │
        ├─ hybrid_engine.py (Combination)
        │   └─ depends on: built-ins
        │       └─ used by: backtester.py
        │
        └─ backtester.py (Orchestrator)
            ├─ depends on: csv, typing, built-ins
            └─ uses: stat_engine, fuzzy_engine, hybrid_engine, kelly

Frontend (TypeScript)
    ├─ pages/*
    │   ├─ Predict.tsx
    │   │   └─ imports → lib/api.ts
    │   │
    │   ├─ Backtest.tsx
    │   │   └─ imports → lib/api.ts
    │   │
    │   ├─ Upload.tsx
    │   │   └─ imports → lib/api.ts
    │   │
    │   └─ Experiments.tsx
    │       └─ imports → lib/api.ts
    │
    └─ lib/
        └─ api.ts
            ├─ imports → axios (HTTP client)
            └─ defines interfaces for all models
```

---

## 🔐 Security Architecture

```
Input → Validation Layer → Business Logic → Output
  │          │
  │          ├─ Type checking (Pydantic)
  │          ├─ Range validation
  │          ├─ Format validation
  │          └─ File validation
  │
  └─ Error Handling
      ├─ Try-except blocks
      ├─ Detailed error messages
      └─ HTTP error codes
```

---

## 📈 Scalability Considerations

### Current Design

- **Stateless API**: Each request is independent
- **In-Memory Storage**: Fast but limited to single instance
- **Efficient Algorithms**: Poisson calc limited to 6 levels
- **No External Dependencies**: All math built-in

### To Scale to Production

1. Replace in-memory storage with database (PostgreSQL)
2. Add caching layer (Redis) for frequently accessed data
3. Use load balancer for multiple API instances
4. Implement API gateway for rate limiting
5. Use message queue for async backtesting (large files)
6. Add monitoring and logging (ELK stack)

---

## 🧪 Testing Strategy

### Unit Test Coverage

- [ ] Kelly criterion edge cases
- [ ] Fuzzy membership functions
- [ ] Poisson probability calculations
- [ ] Hybrid weighting logic

### Integration Tests

- [ ] Prediction pipeline end-to-end
- [ ] Backtest with sample CSV
- [ ] Experiment save/retrieve

### End-to-End Tests

- [ ] Frontend → Backend → Database flow
- [ ] File upload and processing
- [ ] Error handling across full stack

---

## 🚀 Deployment Architecture

### Development

```
Frontend (npm run dev)    ← → Backend (uvicorn --reload)
       (port 5173)                 (port 8000)
```

### Production

```
┌─────────────────┐
│  Nginx Reverse  │
│     Proxy       │
└────────┬────────┘
         │
    ┌────┴────┐
    │          │
┌───▼──┐  ┌───▼──┐
│ API  │  │React │
│ App  │  │Build │
│ (8k) │  │(80k) │
└──────┘  └──────┘
    │
    ▼
 Database
 (PostgreSQL)
```

---

**This architecture ensures scalability, maintainability, and clear separation of concerns.**
