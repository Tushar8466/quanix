import random
import numpy as np
import logging

class BaselineAgent:
    """
    Random Action Agent as Baseline.
    Fully reproducible scores by seeding standard random and NumPy states.
    """
    def __init__(self, action_space, seed=42):
        self.action_space = action_space
        self.seed = seed
        
        # Local reproducible internal state
        self.rng = random.Random(seed)
        np.random.seed(seed)
        
        logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(message)s')
        self.logger = logging.getLogger("BaselineAgent")

    def act(self, observation):
        """Random action: BUY (0), SELL (1), HOLD (2) per stock array."""
        actions = []
        for space_n in self.action_space.nvec:
            actions.append(self.rng.randint(0, space_n - 1))
        return np.array(actions)

    def log_trade(self, step, ticker, action_idx, price, portfolio_val):
        """Format and print logged trade decisions."""
        action_name = ["BUY", "SELL", "HOLD"][action_idx]
        if action_name != "HOLD":
            self.logger.info(f"Day {step:02d} | {ticker} | {action_name} | Price: ${price:>7.2f} | Portfolio: ${portfolio_val:>9.2f}")

if __name__ == "__main__":
    from env.trading_env import ZeroEmotionEnv
    from env.grader import grade_performance
    
    # Evaluate across all 3 OpenEnv difficulty levels
    for diff in ["easy", "medium", "hard"]:
        print(f"\n{'='*20} RUNNING {diff.upper()} MODE {'='*20}")
        env = ZeroEmotionEnv(difficulty=diff, seed=42)
        agent = BaselineAgent(env.action_space, seed=42)
        
        obs, _ = env.reset(seed=42)
        done = False
        portfolio_values = [env.initial_balance]
        
        agent.logger.info(f"Starting balance: ${env.initial_balance:,.2f}")
        
        while not done:
            action = agent.act(obs)
            
            # Extract current prices from the observation vector for logging
            for i, ticker in enumerate(env.tickers):
                price_idx = 1 + (i * 5)
                # Ensure we don't index beyond obs range and handle missing gracefully
                if price_idx < len(obs):
                    price = obs[price_idx]
                    agent.log_trade(env.current_step, ticker, action[i], price, env._get_portfolio_value())
                
            obs, reward, terminated, truncated, _ = env.step(action)
            done = terminated or truncated
            
            portfolio_values.append(env._get_portfolio_value())
            
        agent.logger.info(f"Final Portfolio Value: ${portfolio_values[-1]:,.2f}")
        
        # OpenEnv Grader Hook
        score, metrics = grade_performance(portfolio_values, difficulty=diff)
        print(f"--- {diff.upper()} GRADING ---")
        print(f"Total Return : {metrics['total_return']*100:6.2f}%")
        print(f"Sharpe Ratio : {metrics['sharpe_ratio']:6.2f}")
        print(f"Max Drawdown : {metrics['max_drawdown']*100:6.2f}%")
        print(f"FINAL SCORE  : {score:.3f} / 1.000")
