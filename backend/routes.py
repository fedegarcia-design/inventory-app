from flask import Blueprint, request, jsonify
from models import db, Product, Sale, Cost
from datetime import datetime, timedelta
from sqlalchemy import func, desc
import uuid

api = Blueprint('api', __name__)

# Product routes
@api.route('/products', methods=['GET'])
def get_products():
    """Get all products"""
    try:
        products = Product.query.all()
        return jsonify({
            'success': True,
            'data': [product.to_dict() for product in products]
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/products', methods=['POST'])
def create_product():
    """Create a new product"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('name') or not data.get('sku'):
            return jsonify({'success': False, 'error': 'Name and SKU are required'}), 400
        
        # Check if SKU already exists
        if Product.query.filter_by(sku=data['sku']).first():
            return jsonify({'success': False, 'error': 'SKU already exists'}), 400
        
        # Create new product
        product = Product(
            sku=data['sku'],
            name=data['name'],
            category=data.get('category', ''),
            description=data.get('description', ''),
            base_price=data.get('base_price', 0),
            tax_rate=data.get('tax_rate', 0),
            weight_grams=data.get('weight_grams', 0),
            print_time_hours=data.get('print_time_hours', 0),
            size_dimensions=data.get('size_dimensions', ''),
            color=data.get('color', ''),
            stl_link=data.get('stl_link', ''),
            gcode_link=data.get('gcode_link', ''),
            current_stock=data.get('current_stock', 0)
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': product.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update a product"""
    try:
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
        # Update fields
        if 'name' in data:
            product.name = data['name']
        if 'category' in data:
            product.category = data['category']
        if 'description' in data:
            product.description = data['description']
        if 'base_price' in data:
            product.base_price = data['base_price']
        if 'tax_rate' in data:
            product.tax_rate = data['tax_rate']
        if 'weight_grams' in data:
            product.weight_grams = data['weight_grams']
        if 'print_time_hours' in data:
            product.print_time_hours = data['print_time_hours']
        if 'size_dimensions' in data:
            product.size_dimensions = data['size_dimensions']
        if 'color' in data:
            product.color = data['color']
        if 'stl_link' in data:
            product.stl_link = data['stl_link']
        if 'gcode_link' in data:
            product.gcode_link = data['gcode_link']
        if 'current_stock' in data:
            product.current_stock = data['current_stock']
        
        product.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': product.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Delete a product"""
    try:
        product = Product.query.get_or_404(product_id)
        db.session.delete(product)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Product deleted successfully'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

# Sales routes
@api.route('/sales', methods=['GET'])
def get_sales():
    """Get all sales"""
    try:
        sales = Sale.query.order_by(desc(Sale.created_at)).all()
        return jsonify({
            'success': True,
            'data': [sale.to_dict() for sale in sales]
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/sales', methods=['POST'])
def create_sale():
    """Create a new sale"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('product_id') or not data.get('quantity'):
            return jsonify({'success': False, 'error': 'Product ID and quantity are required'}), 400
        
        # Get product
        product = Product.query.get_or_404(data['product_id'])
        
        # Check stock availability
        if product.current_stock < data['quantity']:
            return jsonify({'success': False, 'error': 'Insufficient stock'}), 400
        
        # Calculate total amount
        unit_price = data.get('unit_price', product.final_price)
        total_amount = unit_price * data['quantity']
        
        # Calculate priority based on rules
        priority = 'Baja'  # Default
        quantity = data['quantity']
        deposit_percentage = data.get('deposit_percentage', 30.0)
        deposit_amount = data.get('deposit_amount', 0)
        
        # Priority rules: Alta if deposit paid, Media if quantity >= 3, otherwise Baja
        if deposit_amount > 0:
            priority = 'Alta'
        elif quantity >= 3:
            priority = 'Media'
        
        # Calculate deposit amounts
        calculated_deposit = total_amount * (deposit_percentage / 100)
        deposit_paid = deposit_amount >= calculated_deposit
        remaining_amount = total_amount - deposit_amount
        
        # Create sale
        sale = Sale(
            product_id=data['product_id'],
            quantity=data['quantity'],
            unit_price=unit_price,
            total_amount=total_amount,
            customer_name=data.get('customer_name', ''),
            customer_phone=data.get('customer_phone', ''),
            customer_email=data.get('customer_email', ''),
            payment_method=data.get('payment_method', 'Transferencia'),
            status=data.get('status', 'Reservado'),
            priority=priority,
            deposit_percentage=deposit_percentage,
            deposit_amount=deposit_amount,
            remaining_amount=remaining_amount,
            deposit_paid=deposit_paid,
            notes=data.get('notes', '')
        )
        
        # Update product stock
        product.current_stock -= data['quantity']
        
        db.session.add(sale)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': sale.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/sales/<int:sale_id>', methods=['GET'])
def get_sale(sale_id):
    """Get a specific sale"""
    try:
        sale = Sale.query.get_or_404(sale_id)
        return jsonify({
            'success': True,
            'data': sale.to_dict()
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# Costs routes
@api.route('/costs', methods=['GET'])
def get_costs():
    """Get all costs"""
    try:
        costs = Cost.query.order_by(desc(Cost.created_at)).all()
        return jsonify({
            'success': True,
            'data': [cost.to_dict() for cost in costs]
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@api.route('/costs', methods=['POST'])
def create_cost():
    """Create a new cost entry"""
    try:
        data = request.get_json()
        
        # Validate required fields
        if not data.get('description') or not data.get('amount'):
            return jsonify({'success': False, 'error': 'Description and amount are required'}), 400
        
        # Create cost
        cost = Cost(
            description=data['description'],
            amount=data['amount'],
            category=data.get('category', ''),
            product_id=data.get('product_id'),
            date=datetime.strptime(data['date'], '%Y-%m-%d').date() if data.get('date') else datetime.utcnow().date()
        )
        
        db.session.add(cost)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'data': cost.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'error': str(e)}), 500

# Dashboard routes
@api.route('/dashboard', methods=['GET'])
def get_dashboard():
    """Get dashboard metrics"""
    try:
        # Total products
        total_products = Product.query.count()
        
        # Total stock value
        total_stock_value = db.session.query(
            func.sum(Product.current_stock * Product.base_price)
        ).scalar() or 0
        
        # Total sales today
        today = datetime.utcnow().date()
        sales_today = Sale.query.filter(
            func.date(Sale.created_at) == today
        ).count()
        
        # Revenue today
        revenue_today = db.session.query(
            func.sum(Sale.total_amount)
        ).filter(
            func.date(Sale.created_at) == today
        ).scalar() or 0
        
        # Total sales this month
        month_start = today.replace(day=1)
        sales_this_month = Sale.query.filter(
            Sale.created_at >= month_start
        ).count()
        
        # Revenue this month
        revenue_this_month = db.session.query(
            func.sum(Sale.total_amount)
        ).filter(
            Sale.created_at >= month_start
        ).scalar() or 0
        
        # Low stock products (less than 10 items)
        low_stock_products = Product.query.filter(
            Product.current_stock < 10
        ).all()
        
        # Top selling products (last 30 days)
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        top_products = db.session.query(
            Product.name,
            func.sum(Sale.quantity).label('total_sold')
        ).join(Sale).filter(
            Sale.created_at >= thirty_days_ago
        ).group_by(Product.id, Product.name).order_by(
            desc('total_sold')
        ).limit(5).all()
        
        return jsonify({
            'success': True,
            'data': {
                'total_products': total_products,
                'total_stock_value': float(total_stock_value),
                'sales_today': sales_today,
                'revenue_today': float(revenue_today),
                'sales_this_month': sales_this_month,
                'revenue_this_month': float(revenue_this_month),
                'low_stock_products': [product.to_dict() for product in low_stock_products],
                'top_products': [
                    {'name': name, 'total_sold': int(total_sold)} 
                    for name, total_sold in top_products
                ]
            }
        }), 200
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500 