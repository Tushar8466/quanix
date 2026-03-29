# ZeroEmotion OpenEnv Meta Hackathon
FROM python:3.10-slim

WORKDIR /app
ENV PORT=7860
ENV PYTHONUNBUFFERED=1

# Install essential build dependencies for pandas/numpy
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy complete environment and agent code
COPY . .

# Ensure data fetching script establishes the cache at image build-time
RUN python data/fetch_data.py

EXPOSE 7860

# Executes the baseline agent validation upon run
CMD ["python", "agent/baseline_agent.py"]
