import numpy as np

def calculate_sharpe_ratio(returns, risk_free_rate=0.0):
    """Calculates risk-adjusted returns metric."""
    if len(returns) < 2: return 0.0
    avg_return = np.mean(returns)
    std_return = np.std(returns)
    if std_return == 0: return 0.0
    return (avg_return - risk_free_rate) / std_return * np.sqrt(252)

def calculate_max_drawdown(portfolio_values):
    """Measures maximum peak-to-trough decline (negative %)."""
    portfolio_values = np.array(portfolio_values)
    peak = np.maximum.accumulate(portfolio_values)
    drawdown = (portfolio_values - peak) / peak
    return np.min(drawdown)

def grade_performance(portfolio_values, difficulty="easy"):
    """
    Grader for OpenEnv Meta Hackathon.
    Produces reproducible fractional score (0.0 to 1.0) with partial credit.
    """
    start_val = portfolio_values[0]
    curr_val = portfolio_values[-1]
    
    total_return = (curr_val - start_val) / start_val
    daily_returns = np.diff(portfolio_values) / portfolio_values[:-1]
    
    sharpe = calculate_sharpe_ratio(daily_returns)
    max_dd = calculate_max_drawdown(portfolio_values) # negative number
    
    # Core rubric target mapping
    if difficulty == "easy":
        # Target 5% Return
        raw_score = total_return / 0.05
        
    elif difficulty == "medium":
        # Target Sharpe 2.0
        raw_score = sharpe / 2.0
        
    elif difficulty == "hard":
        # Return + Sharpe - Drawdown
        # Good Agent Example: 0.1 (Return) + 2.0 (Sharpe) - (-0.05 Drawdown) = 2.15
        # Scale against a high watermark of 3.0 to generate fractional credit
        combined = total_return + sharpe - max_dd 
        raw_score = combined / 3.0
        
    # Boundary capping for 0.0 to 1.0 partial credit
    final_score = min(max(0.0, raw_score), 1.0)
    
    metrics = {
        "total_return": total_return,
        "sharpe_ratio": sharpe,
        "max_drawdown": max_dd,
        "raw_score": raw_score,
        "final_score": final_score
    }
    
    return final_score, metrics
