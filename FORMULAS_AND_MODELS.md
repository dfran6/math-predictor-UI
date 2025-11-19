# Mathematical Formulas & Models

## 1. Kelly Criterion

### Full Formula

$$f = \frac{bp - q}{b}$$

Where:

- **f** = fraction of bankroll to wager
- **b** = net odds - 1 (decimal odds minus 1)
- **p** = probability of winning
- **q** = 1 - p (probability of losing)

### Simplified for Betting

$$f = \frac{p \cdot odds - (1-p)}{odds - 1}$$

### Implementation (with Fractional Kelly)

$$f_{actual} = \min(f_{full} \times k, 0.05)$$

Where:

- **k** = Kelly fraction multiplier (default 0.25 = 25% Kelly for safety)
- **0.05** = 5% bankroll cap per bet (maximum risk limit)

**Stake = Bankroll × f_actual**

---

## 2. Fuzzy Logic (Sugeno-Type Inference)

### Triangular Membership Function

$$
\mu(x) = \begin{cases}
0 & \text{if } x \leq a \text{ or } x \geq c \\
\frac{x-a}{b-a} & \text{if } a < x \leq b \\
\frac{c-x}{c-b} & \text{if } b < x < c
\end{cases}
$$

Where:

- **(a, b, c)** = triangular fuzzy set parameters
- **a** = left support
- **b** = peak (center)
- **c** = right support

### Implied Probability from Odds

$$P_{implied} = \frac{1/odds_1}{1/odds_1 + 1/odds_2 + 1/odds_3}$$

Where odds_1, odds_2, odds_3 are decimal odds for three outcomes

### Fuzzy Rule Firing (Min Operator)

$$\mu_{rule} = \min(\mu_{premise_1}, \mu_{premise_2}, \ldots, \mu_{premise_n})$$

### Defuzzification (Center of Gravity - Weighted Average)

$$output = \frac{\sum_{i} \mu_{rule_i} \times z_i}{\sum_{i} \mu_{rule_i}}$$

Where:

- **μ_rule_i** = strength of rule i
- **z_i** = consequent value of rule i (0.15, 0.30, 0.50, 0.70, 0.85)

---

## 3. Statistical Model (Poisson Distribution)

### Poisson Probability Mass Function

$$P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}$$

Where:

- **λ** = expected value (average goals)
- **k** = number of goals (0, 1, 2, ...)
- **e** = Euler's number (≈2.71828)

### Home Advantage Factor

$$\lambda_{home} = \lambda_{home,base} \times 1.15$$

Where 1.15 is the home advantage multiplier (15% boost to expected goals)

### Probability Home Team Wins

$$P(\text{home wins}) = \sum_{h=0}^{\infty} P(goals_{home}=h) \times \sum_{a=0}^{h-1} P(goals_{away}=a)$$

Implemented as:
$$P(\text{home wins}) = \sum_{h=0}^{5} \frac{e^{-\lambda_{home}} \lambda_{home}^h}{h!} \times \sum_{a=0}^{h-1} \frac{e^{-\lambda_{away}} \lambda_{away}^a}{a!}$$

### Blended with Historical Win Rate (60-40 Split)

$$P_{model} = 0.6 \times P_{poisson} + 0.4 \times P_{historical}$$

### Market Regression (Regress Toward 50%)

$$P_{final} = 0.7 \times P_{model} + 0.3 \times 0.5$$

This accounts for systematic overestimation and market calibration

---

## 4. Hybrid Combination

### Adaptive Weighted Average

$$P_{hybrid} = \frac{w_{stat} \times P_{stat} + w_{fuzzy} \times P_{fuzzy}}{w_{stat} + w_{fuzzy}}$$

Where:

- **w_stat** = confidence weight for statistical model
- **w_fuzzy** = confidence weight for fuzzy model
- Default: both weights = 0.5 (equal weighting)

### Bounds Enforcement

$$P_{final} = \max(0.0, \min(P_{hybrid}, 1.0))$$

---

## 5. Expected Value Calculation

### Expected Value of a Bet

$$EV = (P_{win} \times Profit_{win}) + (P_{loss} \times Loss_{loss})$$

### For Decimal Odds

$$EV = P \times (Odds - 1) - (1-P)$$

Where:

- **P** = probability of winning
- **Odds** = decimal odds offered
- If EV > 0, the bet has positive expected value (favorable bet)

### Example:

- P = 0.55 (55% win probability)
- Odds = 2.0 (100% profit if win)
- EV = 0.55 × 1.0 - 0.45 = 0.10 (10% positive edge)

---

## 6. Backtest Metrics

### Return on Investment (ROI)

$$ROI = \frac{Final\_Bankroll - Initial\_Bankroll}{Initial\_Bankroll} \times 100\%$$

### Win Rate

$$WR = \frac{Winning\_Bets}{Total\_Bets} \times 100\%$$

### Average Return per Bet

$$Avg\_Return = \frac{ROI}{Total\_Bets}$$

### Equity Curve

$$Bankroll_t = Bankroll_{t-1} + Profit_t$$

Where:

- If bet wins: $Profit_t = Stake \times (Odds - 1)$
- If bet loses: $Profit_t = -Stake$

---

## 7. Input Validation Bounds

| Parameter      | Min   | Max  | Purpose                                |
| -------------- | ----- | ---- | -------------------------------------- |
| Home Goals Avg | 0.1   | 5.0  | Prevent division by zero, cap outliers |
| Away Goals Avg | 0.1   | 5.0  | Prevent division by zero, cap outliers |
| Win Rate       | 0.01  | 0.99 | Meaningful probability range           |
| Odds           | > 1.0 | ∞    | No negative odds                       |
| Kelly Fraction | 0.0   | 1.0  | Conservative to full Kelly             |
| Bankroll       | > 0   | ∞    | Positive money only                    |

---

## 8. Example Calculation Flow

### Input Data

```
Home Goals Avg = 1.5
Away Goals Avg = 1.2
Home Win Rate = 0.55
Away Win Rate = 0.45
Odds (Home) = 2.0
Odds (Draw) = 3.5
Odds (Away) = 3.8
Bankroll = 1000
Kelly Fraction = 0.5
```

### Step 1: Statistical Probability

```
λ_home = 1.5 × 1.15 = 1.725
P_poisson = Σ P(home=h) × Σ P(away<h)  ≈ 0.509
P_model = 0.6 × 0.509 + 0.4 × 0.55  ≈ 0.527
P_stat = 0.7 × 0.527 + 0.3 × 0.5  ≈ 0.519
```

### Step 2: Fuzzy Probability

```
P_implied = (1/2.0) / (1/2.0 + 1/3.5 + 1/3.8)  ≈ 0.37
Fuzzify inputs → membership values
Apply rules → fire strengths
Defuzzify → P_fuzzy ≈ 0.546
```

### Step 3: Hybrid Combination

```
P_hybrid = (0.5 × 0.519 + 0.5 × 0.546) / 1.0  ≈ 0.533
```

### Step 4: Kelly Calculation

```
b = 2.0 - 1.0 = 1.0
q = 1 - 0.533 = 0.467
f_full = (0.533 × 1.0 - 0.467) / 1.0 = 0.066 = 6.6%
f_actual = min(0.066 × 0.5, 0.05) = 0.033 = 3.3%
Stake = 1000 × 0.033 = $33
```

### Output

```
P_stat = 0.519
P_fuzzy = 0.546
P_hybrid = 0.533
Kelly Fraction = 0.033
Recommended Stake = $33
```

---

## 9. Assumptions & Limitations

### Statistical Model Assumptions

- Goals follow Poisson distribution
- Home advantage is constant at 1.15x
- Historical win rate is reliable indicator
- No correlation between home/away goals

### Fuzzy Model Assumptions

- Membership functions are triangular (simplification)
- Rules capture relevant patterns
- Implied odds are accurate

### Overall System Assumptions

- Markets are efficient (no systematic mispricing except our edge)
- Historical data is representative of future
- No change in team composition or form
- Outcomes are binary (win/loss, ignore draws)

### Limitations

- Requires accurate input data
- Models assume soccer/football context
- Kelly criterion assumes infinite bankroll and continuous betting
- No account for hot/cold streaks or variance
- In-memory data storage (no persistence)

---

## 10. Optimization Recommendations

1. **Tune Fuzzy Rules**: Adjust membership function parameters based on real data
2. **Adjust Weights**: Experiment with stat vs fuzzy weighting (currently 50-50)
3. **Home Advantage**: Test different multipliers (currently 1.15)
4. **Kelly Fraction**: Consider 15% or 10% Kelly for more conservative approach
5. **Regression Weight**: Adjust market regression factor (currently 30%)
6. **Edge Threshold**: Change minimum edge requirement (currently 2%)

---

**All formulas have been implemented and tested in the codebase.**
**See code comments for specific line references.**
