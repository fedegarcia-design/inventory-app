# Inventory Management System

A responsive web application for managing product catalog, stock, costs, and sales with an iOS-inspired design.

## Features

- 📱 **iOS-style UI**: Clean, modern interface with gradients and native-like components
- 📦 **Product Catalog**: Manage products with SKU, name, category, attributes, and pricing
- 📊 **Stock Management**: Real-time stock tracking with automatic updates on sales
- 💰 **Sales Tracking**: Record sales with customer information and payment methods
- 📈 **Dashboard**: Key metrics and analytics
- 🐳 **Containerized**: Docker-based deployment for consistency across environments
- 🔄 **Responsive**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Ionic + React (iOS aesthetic)
- **Backend**: Flask + SQLite (lightweight and low-maintenance)
- **Database**: SQLite (embedded, no server management)
- **Containerization**: Docker + Docker Compose
- **Deployment Ready**: AWS-compatible architecture

## Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd inventory-app
```

2. Start the application:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost
- Backend API: http://localhost:5000

### Development

To run in development mode with hot reloading:

```bash
# Backend development
cd backend
pip install -r requirements.txt
flask run

# Frontend development
cd frontend
npm install
ionic serve
```

## Project Structure

```
├── backend/                 # Flask API server
│   ├── app.py              # Main Flask application
│   ├── models.py           # Database models
│   ├── routes.py           # API endpoints
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Backend container
├── frontend/               # Ionic React application
│   ├── src/                # Source code
│   ├── public/             # Static assets
│   ├── package.json        # Node dependencies
│   └── Dockerfile          # Frontend container
├── docker-compose.yml      # Container orchestration
└── README.md              # This file
```

## API Endpoints

### Products
- `GET /api/products` - List all products
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Sales
- `GET /api/sales` - List all sales
- `POST /api/sales` - Create new sale
- `GET /api/sales/{id}` - Get sale details

### Dashboard
- `GET /api/dashboard` - Get aggregated metrics

## Database Schema

### Products
- id (Primary Key)
- sku (Unique identifier)
- name
- category
- description
- base_price
- tax_rate
- current_stock
- created_at
- updated_at

### Sales
- id (Primary Key)
- product_id (Foreign Key)
- quantity
- unit_price
- total_amount
- customer_name
- payment_method
- status
- notes
- created_at

## Deployment

### Local Development
The application is containerized and ready for local development using Docker Compose.

### AWS Deployment
The application can be deployed to AWS using:
- **Elastic Beanstalk**: For simple deployment
- **ECS**: For container orchestration
- **Cloud Run**: For serverless containers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License. 