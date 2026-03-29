from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import json
import os
import sys

# Ensure Python can find env and agent folders
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from env.trading_env import ZeroEmotionEnv
from agent.baseline_agent import BaselineAgent

app = FastAPI()

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "Online", "service": "ZeroEmotion Engine"}

@app.post("/simulate")
async def run_simulation():
    """
    Triggers a full simulation run synchronously.
    """
    try:
        env = ZeroEmotionEnv(difficulty="medium", seed=42)
        agent = BaselineAgent(env.action_space, seed=42)
        obs, _ = env.reset(seed=42)
        done = False
        results = []
        
        while not done:
            action = agent.act(obs)
            
            telemetry = {
                "step": int(env.current_step),
                "cash": float(env.current_balance),
                "portfolio_value": float(env._get_portfolio_value()),
                "stocks": {}
            }
            
            for i, ticker in enumerate(env.tickers):
                price_idx = 1 + (i * 5)
                price = float(obs[price_idx]) if price_idx < len(obs) else 0.0
                act_name = ["BUY", "SELL", "HOLD"][action[i]]
                holding = float(env.holdings[ticker])
                
                # Fetch deeper O-H-L-C natively from Pandas history frame
                try:
                    row = env.data[ticker].iloc[env.current_step]
                    o = float(row.get('Open', price))
                    h = float(row.get('High', price * 1.01))
                    l = float(row.get('Low', price * 0.99))
                    c = price
                except Exception:
                    # Generic fallback if at terminal edge
                    o, h, l, c = price, price, price, price
                
                telemetry["stocks"][ticker] = {
                    "price": price,
                    "open": o,
                    "high": h,
                    "low": l,
                    "close": c,
                    "action": act_name,
                    "holding": holding
                }
                
            obs, reward, terminated, truncated, _ = env.step(action)
            done = terminated or truncated
            telemetry["reward"] = float(reward)
            
            results.append(telemetry)
            
        with open("simulation_results.json", "w") as f:
            json.dump(results, f)
            
        return {"message": "Simulation complete", "status": "success", "steps": len(results)}
    except Exception as e:
        with open("simulation_error.log", "w") as f:
            f.write(str(e))
        return {"error": str(e)}

@app.get("/results")
def get_results():
    if os.path.exists("simulation_results.json"):
        with open("simulation_results.json", "r") as f:
            return json.load(f)
    return {"error": "No results found"}

if __name__ == "__main__":
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)
