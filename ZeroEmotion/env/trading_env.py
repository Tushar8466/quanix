import gymnasium as gym
from gymnasium import spaces
import numpy as np
import pandas as pd
import random
import os

class ZeroEmotionEnv(gym.Env):
    """
    OpenEnv Stock Trading Environment for Meta Hackathon.
    ZeroEmotion is designed as an emotionless, purely data-driven trading environment.
    """
    metadata = {"render_modes": ["human"]}

    def __init__(self, difficulty="easy", initial_balance=10000.0, seed=42):
        super(ZeroEmotionEnv, self).__init__()
        
        self.difficulty = difficulty
        self.initial_balance = initial_balance
        self.current_balance = initial_balance
        self.seed_value = seed
        self._set_difficulty_params()
        
        # Action space: 0=BUY, 1=SELL, 2=HOLD for each stock
        self.action_space = spaces.MultiDiscrete([3] * len(self.tickers))
        
        # Observation space: Cash + (Price, Holdings, MA5, MA20, RSI) per stock
        self.n_features = 1 + (len(self.tickers) * 5)
        self.observation_space = spaces.Box(
            low=-np.inf, high=np.inf, 
            shape=(self.n_features,), 
            dtype=np.float32
        )
        
        self.data = {}
        self.current_step = 0
        self.holdings = {ticker: 0.0 for ticker in self.tickers}
        self.total_trades = 0
        
        self._load_data()
        
    def _set_difficulty_params(self):
        """Configure constraints based on OpenEnv difficulty."""
        if self.difficulty == "easy":
            self.tickers = ["AAPL"]
            self.window_days = 30
            self.fee = 0.0
            self.slippage = 0.0
            self.short_allowed = False
        elif self.difficulty == "medium":
            self.tickers = ["AAPL", "TSLA", "GOOGL"]
            self.window_days = 60
            self.fee = 0.001
            self.slippage = 0.0
            self.short_allowed = False
        elif self.difficulty == "hard":
            self.tickers = ["AAPL", "TSLA", "GOOGL", "MSFT", "AMZN", "META", "NVDA", "NFLX", "ADBE", "PYPL"]
            self.window_days = 90
            self.fee = 0.001
            self.slippage = 0.0005
            self.short_allowed = True
            
        self.max_steps = self.window_days
        
    def _load_data(self):
        """Loads cached historic data or generates fallback."""
        cache_dir = os.path.join(os.path.dirname(__file__), "..", "data", "cache")
        import glob
        
        for ticker in self.tickers:
            files = glob.glob(os.path.join(cache_dir, f"{ticker}_*.csv"))
            if files:
                df = pd.read_csv(files[-1], index_col=0, parse_dates=True)
                self.data[ticker] = df
            else:
                # Fallback mock data if fetch_data.py has not been run
                prices = np.cumprod(1 + np.random.normal(0, 0.015, self.window_days + 30)) * 100
                df = pd.DataFrame({"Close": prices}, index=pd.date_range(start="2024-01-01", periods=len(prices)))
                df['MA5'] = df['Close'].rolling(window=5).mean()
                df['MA20'] = df['Close'].rolling(window=20).mean()
                df['RSI'] = 50.0  # Simplified fallback
                self.data[ticker] = df.ffill().bfill()
                
        # Align timelines
        common_indices = set(self.data[self.tickers[0]].index)
        for ticker in self.tickers[1:]:
            common_indices = common_indices.intersection(self.data[ticker].index)
            
        common_indices = sorted(list(common_indices))[-self.window_days:]
        for ticker in self.tickers:
            self.data[ticker] = self.data[ticker].loc[common_indices]

    def reset(self, seed=None, options=None):
        """Reset the environment to start a new episode."""
        super().reset(seed=seed)
        if seed is not None:
            random.seed(seed)
            np.random.seed(seed)
            self.seed_value = seed
            
        self.current_balance = self.initial_balance
        self.holdings = {ticker: 0.0 for ticker in self.tickers}
        self.current_step = 0
        self.total_trades = 0
        
        return self._get_obs(), {}

    def state(self):
        """OpenEnv API standard state retrieval."""
        return self._get_obs()

    def _get_obs(self):
        """Construct the state observation vector."""
        obs = [self.current_balance]
        for ticker in self.tickers:
            if self.current_step < len(self.data[ticker]):
                row = self.data[ticker].iloc[self.current_step]
                price = float(np.ravel(row['Close'])[0])
                if pd.isna(price): price = 0.0
                holding = float(self.holdings[ticker])
                
                ma5 = float(np.ravel(row.get('MA5', price))[0])
                ma20 = float(np.ravel(row.get('MA20', price))[0])
                rsi = float(np.ravel(row.get('RSI', 50.0))[0])
                
                obs.extend([price, holding, ma5, ma20, rsi])
            else:
                obs.extend([0.0, 0.0, 0.0, 0.0, 50.0])
        return np.array(obs, dtype=np.float32)

    def _get_portfolio_value(self):
        """Calculate total current value (cash + equities)."""
        val = self.current_balance
        for ticker in self.tickers:
            if self.current_step < len(self.data[ticker]):
                price = float(np.ravel(self.data[ticker].iloc[self.current_step]['Close'])[0])
                if not pd.isna(price):
                    val += self.holdings[ticker] * price
        return val

    def step(self, actions):
        """Execute one time-step within the environment."""
        prev_val = self._get_portfolio_value()
        
        # Benchmark value for Bonus Calculation (Buy and Hold)
        bench_val = self.initial_balance
        if self.current_step > 0:
            weight = 1.0 / len(self.tickers)
            capital_per_ticker = self.initial_balance * weight
            for ticker in self.tickers:
                p0 = float(np.ravel(self.data[ticker].iloc[0]['Close'])[0])
                p_curr = float(np.ravel(self.data[ticker].iloc[self.current_step]['Close'])[0])
                if p0 > 0 and not pd.isna(p_curr):
                    bench_val += capital_per_ticker * ((p_curr - p0) / p0)
                    
        trade_occurred = False
        
        # Execute actions array
        for i, ticker in enumerate(self.tickers):
            action = actions[i] # 0=BUY, 1=SELL, 2=HOLD
            
            if self.current_step >= len(self.data[ticker]): continue
            price = float(np.ravel(self.data[ticker].iloc[self.current_step]['Close'])[0])
            
            # Edge cases: missing data
            if pd.isna(price) or price <= 0: continue 
            
            portfolio_val = self._get_portfolio_value()
            max_pos_val = portfolio_val * 0.3 # 30% rule
            current_pos_val = self.holdings[ticker] * price
            
            if action == 0: # BUY
                can_buy_val = min(self.current_balance, max_pos_val - current_pos_val)
                if can_buy_val > price:
                    shares = can_buy_val // (price * (1 + self.fee + self.slippage))
                    if shares > 0:
                        self.current_balance -= shares * price * (1 + self.fee + self.slippage)
                        self.holdings[ticker] += shares
                        trade_occurred = True
                        
            elif action == 1: # SELL
                if self.holdings[ticker] > 0:
                    shares = self.holdings[ticker]
                    self.current_balance += shares * price * (1 - self.fee - self.slippage)
                    self.holdings[ticker] -= shares
                    trade_occurred = True
                elif self.short_allowed: # Short selling constraint for Hard mode
                    can_short_val = max_pos_val + current_pos_val
                    if can_short_val > price:
                        shares = can_short_val // (price * (1 + self.fee + self.slippage))
                        if shares > 0:
                            self.current_balance += shares * price * (1 - self.fee - self.slippage)
                            self.holdings[ticker] -= shares
                            trade_occurred = True
                            
        self.current_step += 1
        curr_val = self._get_portfolio_value()
        
        # Termination conditions
        terminated = (self.current_step >= self.window_days - 1)
        truncated = (curr_val < self.initial_balance * 0.2) # Max drawdown drop trigger
        
        # OpenEnv REWARD FUNCTION
        # 1. Base proportional return
        base_reward = (curr_val - prev_val) / prev_val if prev_val != 0 else 0
        
        # 2. Bonus reward for beating buy-and-hold benchmark
        bonus = 0.001 if curr_val > bench_val else 0.0
            
        # 3. Penalty for excessive trading
        penalty = 0.0001 if trade_occurred else 0.0
            
        reward = base_reward + bonus - penalty
        
        return self._get_obs(), reward, terminated, truncated, {}
