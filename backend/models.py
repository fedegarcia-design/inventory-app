from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from decimal import Decimal

db = SQLAlchemy()

class Product(db.Model):
    __tablename__ = 'products'
    
    id = db.Column(db.Integer, primary_key=True)
    sku = db.Column(db.String(50), unique=True, nullable=False)
    name = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(100))
    description = db.Column(db.Text)
    
    # Pricing
    base_price = db.Column(db.Numeric(10, 2), nullable=False, default=0)
    tax_rate = db.Column(db.Numeric(5, 2), default=0)  # Percentage
    
    # 3D Printing specific fields
    weight_grams = db.Column(db.Numeric(8, 2), nullable=False, default=0)  # Weight in grams
    print_time_hours = db.Column(db.Numeric(6, 2), nullable=False, default=0)  # Print time in hours
    size_dimensions = db.Column(db.String(100))  # Size/dimensions (e.g., "10x5x3 cm")
    color = db.Column(db.String(50))  # Color
    stl_link = db.Column(db.String(500))  # URL to STL file
    gcode_link = db.Column(db.String(500))  # URL to G-code file
    
    # Inventory
    current_stock = db.Column(db.Integer, default=0)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationship
    sales = db.relationship('Sale', backref='product', lazy=True)
    
    @property
    def final_price(self):
        """Calculate final price including tax"""
        if self.tax_rate:
            return float(self.base_price) * (1 + float(self.tax_rate) / 100)
        return float(self.base_price)
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization"""
        return {
            'id': self.id,
            'sku': self.sku,
            'name': self.name,
            'category': self.category,
            'description': self.description,
            'base_price': float(self.base_price),
            'tax_rate': float(self.tax_rate),
            'final_price': self.final_price,
            'weight_grams': float(self.weight_grams) if self.weight_grams else 0,
            'print_time_hours': float(self.print_time_hours) if self.print_time_hours else 0,
            'size_dimensions': self.size_dimensions,
            'color': self.color,
            'stl_link': self.stl_link,
            'gcode_link': self.gcode_link,
            'current_stock': self.current_stock,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class Sale(db.Model):
    __tablename__ = 'sales'
    
    id = db.Column(db.Integer, primary_key=True)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    unit_price = db.Column(db.Numeric(10, 2), nullable=False)
    total_amount = db.Column(db.Numeric(10, 2), nullable=False)
    customer_name = db.Column(db.String(200))
    customer_phone = db.Column(db.String(50))
    customer_email = db.Column(db.String(100))
    payment_method = db.Column(db.String(50), default='Transferencia')  # Transferencia, Efectivo, Otro
    
    # Sistema de reservas
    status = db.Column(db.String(20), default='Reservado')  # Reservado, Pagado, Completado, Cancelado
    priority = db.Column(db.String(10), default='Baja')  # Alta, Media, Baja
    deposit_percentage = db.Column(db.Numeric(5, 2), default=30.0)  # Porcentaje de seña
    deposit_amount = db.Column(db.Numeric(10, 2), default=0)  # Monto de seña pagado
    remaining_amount = db.Column(db.Numeric(10, 2), default=0)  # Monto restante
    deposit_paid = db.Column(db.Boolean, default=False)  # Si se pagó la seña
    
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    @property
    def calculated_deposit(self):
        """Calculate deposit amount based on percentage"""
        return float(self.total_amount) * (float(self.deposit_percentage) / 100)
    
    @property
    def calculated_remaining(self):
        """Calculate remaining amount after deposit"""
        return float(self.total_amount) - float(self.deposit_amount or 0)
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization"""
        return {
            'id': self.id,
            'product_id': self.product_id,
            'product_name': self.product.name if self.product else None,
            'quantity': self.quantity,
            'unit_price': float(self.unit_price),
            'total_amount': float(self.total_amount),
            'customer_name': self.customer_name,
            'customer_phone': self.customer_phone,
            'customer_email': self.customer_email,
            'payment_method': self.payment_method,
            'status': self.status,
            'priority': self.priority,
            'deposit_percentage': float(self.deposit_percentage),
            'deposit_amount': float(self.deposit_amount or 0),
            'remaining_amount': float(self.remaining_amount or 0),
            'deposit_paid': self.deposit_paid,
            'calculated_deposit': self.calculated_deposit,
            'calculated_remaining': self.calculated_remaining,
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Cost(db.Model):
    __tablename__ = 'costs'
    
    id = db.Column(db.Integer, primary_key=True)
    description = db.Column(db.String(200), nullable=False)
    amount = db.Column(db.Numeric(10, 2), nullable=False)
    category = db.Column(db.String(100))
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'))
    date = db.Column(db.Date, nullable=False, default=datetime.utcnow().date)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship
    product = db.relationship('Product', backref='costs')
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization"""
        return {
            'id': self.id,
            'description': self.description,
            'amount': float(self.amount),
            'category': self.category,
            'product_id': self.product_id,
            'product_name': self.product.name if self.product else None,
            'date': self.date.isoformat() if self.date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        } 