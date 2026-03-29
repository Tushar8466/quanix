# ZeroEmotion: OpenEnv AI Trading Environment

Built for the **Meta OpenEnv Hackathon**, ZeroEmotion is a high-impact, autonomous stock trading environment configured to test Reinforcement Learning agents purely on numerical intelligence, free from the noise of human sentiment.

## 📊 Environment Structure

ZeroEmotion provides a **Gymnasium-compliant API** designed with three dynamic difficulty scaling settings ensuring robust validation of RL Agents.

### 🕹️ Action Space
The environment operates with a **MultiDiscrete** action space configured for each stock in the active ticker list:
- **0 `BUY`**: Acquire maximum possible shares, constrained strictly to a **30% max position sizing** rule.
- **1 `SELL`**: Completely liquidate existing holdings. (Permits short selling natively under `Hard` mode).
- **2 `HOLD`**: Wait for subsequent market ticks.

### 👁️ Observation Space
Flattened vector constructed individually for each ticker tracking multi-dimensional state inputs:
- **Cash Balance**: The initial base uninvested pool ($10,000 Starting).
- **Current Price**: Resolved live via cached `yfinance` histories.
- **Portfolio Holdings**: Quantity of shares held.
- **Moving Averages (MA5/MA20)**: Engineered 5 and 20 day technical trackers.
- **RSI Indicator**: Rolling momentum analysis (14-day relative strength index).

---

## 🏗️ Grading Rubric (`grader.py`)
Partial scoring runs strictly from `0.0` to `1.0` evaluating execution against benchmarks:

- **EASY** (AAPL / 30 Days): Evaluated completely on raw gains.
  - `Score = total_return / 0.05` (5% ROI requirement)
- **MEDIUM** (AAPL, TSLA, GOOGL / 60 Days / 0.1% Fees): Assessed under basic constraints.
  - `Score = sharpe_ratio / 2.0` (2.0 Sharpe target)
- **HARD** (10 Tickers / 90 Days / 0.1% Fees / Slippage / Shorting Allowed): Fully-weighted environment stress test.
  - `Score = Return + Sharpe - Drawdown` (Adjusted out of 3.0 relative score standard).

---

## 🛠️ Deploy & Run

### 1. Manual Execution
**Clone and prep your local environment:**
```bash
git clone <your-repo>
cd ZeroEmotion
pip install -r requirements.txt
```

**Fetch pre-cached indicators from yfinance:**
```bash
python data/fetch_data.py
```

**Execute reproducible Baseline Agent (random seeding):**
```bash
python agent/baseline_agent.py
```
> Outputs trade execution records per-tick directly evaluating final OpenEnv metrics.

### 2. Docker / Hugging Face Spaces Integration
Pre-configured for Spaces usage natively:
```bash
docker build -t zeroemotion .
docker run -p 7860:7860 zeroemotion
```

---

## 🧠 Training an Agent Integration Protocol
ZeroEmotion is immediately compatible natively for PPO / DQN agent modeling by exploiting `stable-baselines3`:
```python
from stable_baselines3 import PPO
from env.trading_env import ZeroEmotionEnv

env = ZeroEmotionEnv(difficulty="medium")
model = PPO("MlpPolicy", env, verbose=1)
model.learn(total_timesteps=100_000)
```
