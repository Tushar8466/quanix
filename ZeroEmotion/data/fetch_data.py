import yfinance as yf
import pandas as pd
import os
from datetime import datetime, timedelta

def fetch_and_cache_data(tickers, start_date, end_date, cache_dir="cache"):
    """
    Download yfinance history.
    Cache data locally to prevent excessive API hitting.
    Reindexes data to cover missing days via backfill/forward-fill.
    """
    if not os.path.exists(cache_dir):
        os.makedirs(cache_dir)
        
    for ticker in tickers:
        cache_file = os.path.join(cache_dir, f"{ticker}_{start_date}_{end_date}.csv")
        
        if os.path.exists(cache_file):
            print(f"[{ticker}] Loading from cache: {cache_file}")
            df = pd.read_csv(cache_file, index_col=0, parse_dates=True)
            continue
            
        print(f"[{ticker}] Fetching from yfinance...")
        # progress=False suppresses visual progress bars to keep logs clean
        df = yf.download(ticker, start=start_date, end=end_date, progress=False)
        
        if df.empty:
            print(f"[{ticker}] WARNING: No data found.")
            continue
            
        if isinstance(df.columns, pd.MultiIndex):
            df.columns = df.columns.droplevel(1)
            
        # Clean Market Holidays and Missing Data
        # Reindex to all business days, filling missing quotes gracefully.
        b_days = pd.date_range(start=df.index.min(), end=df.index.max(), freq='B')
        df = df.reindex(b_days).ffill().bfill()
        
        # Build embedded technical indicators (Moving Averages + RSI)
        df['MA5'] = df['Close'].rolling(window=5).mean()
        df['MA20'] = df['Close'].rolling(window=20).mean()
        
        # Calculate Relative Strength Index (RSI 14-day)
        delta = df['Close'].diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
        loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
        rs = gain / loss
        df['RSI'] = 100 - (100 / (1 + rs))
        
        # Ensure first few rows without indicators are backfilled
        df = df.bfill() 
        
        # Cache locally
        df.to_csv(cache_file)
        print(f"[{ticker}] Feature engineering complete. Cached.")

if __name__ == "__main__":
    # Ensure all required tickers across all modes can be cached
    ALL_TICKERS = ["AAPL", "TSLA", "GOOGL", "MSFT", "AMZN", "META", "NVDA", "NFLX", "ADBE", "PYPL"]
    
    # 90 simulation days requires padded historical days for MAs / RSI to kick in safely
    end_date = datetime.now()
    start_date = end_date - timedelta(days=150)
    
    cache_path = os.path.join(os.path.dirname(__file__), "cache")
    fetch_and_cache_data(
        tickers=ALL_TICKERS, 
        start_date=start_date.strftime('%Y-%m-%d'), 
        end_date=end_date.strftime('%Y-%m-%d'), 
        cache_dir=cache_path
    )
    
    print("\nData provisioning complete. The ZeroEmotion environment is primed.")
