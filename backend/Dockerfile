FROM python:3.11-slim

WORKDIR /app

# Install system dependencies for mysqlclient and psycopg2
RUN apt-get update && apt-get install -y \
    build-essential \
    pkg-config \
    default-libmysqlclient-dev \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*


COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Make the startup script executable
RUN chmod +x startup.sh

# Run with Gunicorn
CMD ["./startup.sh"]
