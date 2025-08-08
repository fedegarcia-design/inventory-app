from flask import Flask
from flask_cors import CORS
from models import db
from routes import api
import os

def create_app():
    app = Flask(__name__)
    
    # Configuration
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:////app/data/inventory.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key')
    
    # Initialize extensions
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    db.init_app(app)
    
    # Register blueprints
    app.register_blueprint(api, url_prefix='/api')
    
    # Create database tables
    with app.app_context():
        db.create_all()
        
        # Add some sample data if database is empty
        from models import Product, Sale
        if Product.query.count() == 0:
            sample_products = [
                Product(
                    sku='LAM-LOT-M',
                    name='Lámpara Loto Mediana',
                    category='Lamp',
                    description='Lámpara decorativa con diseño de loto',
                    base_price=14520,
                    tax_rate=0,
                    weight_grams=250,
                    print_time_hours=8.0,
                    size_dimensions='12x12x15 cm',
                    color='Blanco',
                    current_stock=3
                ),
                Product(
                    sku='LAM-ROC-G',
                    name='Lámpara Rocket Grande',
                    category='Lamp',
                    description='Lámpara con diseño de cohete espacial',
                    base_price=16940,
                    tax_rate=0,
                    weight_grams=350,
                    print_time_hours=9.0,
                    size_dimensions='8x8x25 cm',
                    color='Blanco',
                    current_stock=2
                ),
                Product(
                    sku='MAC-GEO-S',
                    name='Maceta Geométrica Pequeña',
                    category='Planter',
                    description='Maceta con diseño geométrico moderno',
                    base_price=6950,
                    tax_rate=0,
                    weight_grams=120,
                    print_time_hours=3.5,
                    size_dimensions='10x10x8 cm',
                    color='Gris',
                    current_stock=5
                ),
                Product(
                    sku='MAC-GEO-L',
                    name='Maceta Geométrica Grande',
                    category='Planter',
                    description='Maceta geométrica de mayor tamaño',
                    base_price=9680,
                    tax_rate=0,
                    weight_grams=280,
                    print_time_hours=5.0,
                    size_dimensions='15x15x12 cm',
                    color='Gris',
                    current_stock=4
                ),
                Product(
                    sku='DEC-PVEL-S',
                    name='Porta Velas Espiral Pequeño',
                    category='Décor',
                    description='Porta velas con diseño espiral elegante',
                    base_price=4840,
                    tax_rate=0,
                    weight_grams=90,
                    print_time_hours=2.0,
                    size_dimensions='8x8x6 cm',
                    color='Rojo',
                    current_stock=8
                )
            ]
            
            for product in sample_products:
                db.session.add(product)
            
            db.session.commit()
    
    @app.route('/health')
    def health_check():
        return {'status': 'healthy', 'message': 'Inventory API is running'}
    
    return app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 