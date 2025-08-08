#!/bin/bash

echo "🛑 Stopping Inventory Management System..."
echo ""

# Stop and remove containers
docker-compose down

echo "✅ Application stopped successfully!"
echo ""
echo "To start again, run: ./start.sh" 