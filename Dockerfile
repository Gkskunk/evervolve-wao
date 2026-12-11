FROM python:3.12-slim

WORKDIR /app

# Install Node.js for Vite build safely
RUN apt-get update && apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_20.x > nodesource_setup.sh && \
    chmod +x nodesource_setup.sh && \
    ./nodesource_setup.sh && \
    apt-get install -y nodejs && \
    rm nodesource_setup.sh && \
    apt-get clean

COPY . .

# Build frontend
RUN npm install --legacy-peer-deps
RUN npm run build

# Install Python backend
WORKDIR /app/backend
RUN pip install --no-cache-dir -r requirements.txt

# Create static directory to serve frontend
RUN mkdir -p static && cp -r ../dist/* static/

EXPOSE 8080
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
