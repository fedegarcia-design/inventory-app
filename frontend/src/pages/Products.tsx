import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonBadge,
  IonSpinner,
  IonSearchbar,
  IonModal,
  IonInput,
  IonTextarea,
  IonAlert,
  IonToast,
  IonGrid,
  IonRow,
  IonCol,
  IonChip
} from '@ionic/react';
import {
  addOutline,
  createOutline,
  trashOutline,
  cubeOutline,
  colorPaletteOutline,
  timeOutline,
  scaleOutline,
  linkOutline
} from 'ionicons/icons';

interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  description: string;
  base_price: number;
  tax_rate: number;
  final_price: number;
  weight_grams: number;
  print_time_hours: number;
  size_dimensions: string;
  color: string;
  stl_link: string;
  gcode_link: string;
  current_stock: number;
  created_at: string;
  updated_at: string;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState<'success' | 'danger'>('success');

  // Form state
  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    category: '',
    description: '',
    base_price: '',
    tax_rate: '',
    weight_grams: '',
    print_time_hours: '',
    size_dimensions: '',
    color: '',
    stl_link: '',
    gcode_link: '',
    current_stock: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      const result = await response.json();
      
      if (result.success) {
        setProducts(result.data);
      } else {
        setToastMessage('Error loading products');
        setToastColor('danger');
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage('Network error occurred');
      setToastColor('danger');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        sku: product.sku,
        name: product.name,
        category: product.category,
        description: product.description,
        base_price: product.base_price.toString(),
        tax_rate: product.tax_rate.toString(),
        weight_grams: product.weight_grams.toString(),
        print_time_hours: product.print_time_hours.toString(),
        size_dimensions: product.size_dimensions,
        color: product.color,
        stl_link: product.stl_link,
        gcode_link: product.gcode_link,
        current_stock: product.current_stock.toString()
      });
    } else {
      setEditingProduct(null);
      setFormData({
        sku: '',
        name: '',
        category: '',
        description: '',
        base_price: '',
        tax_rate: '',
        weight_grams: '',
        print_time_hours: '',
        size_dimensions: '',
        color: '',
        stl_link: '',
        gcode_link: '',
        current_stock: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleSave = async () => {
    try {
      const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sku: formData.sku,
          name: formData.name,
          category: formData.category,
          description: formData.description,
          base_price: parseFloat(formData.base_price) || 0,
          tax_rate: parseFloat(formData.tax_rate) || 0,
          weight_grams: parseFloat(formData.weight_grams) || 0,
          print_time_hours: parseFloat(formData.print_time_hours) || 0,
          size_dimensions: formData.size_dimensions,
          color: formData.color,
          stl_link: formData.stl_link,
          gcode_link: formData.gcode_link,
          current_stock: parseInt(formData.current_stock) || 0
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setToastMessage(editingProduct ? '¡Producto actualizado!' : '¡Producto creado!');
        setToastColor('success');
        setShowToast(true);
        closeModal();
        fetchProducts();
      } else {
        setToastMessage(result.error || 'Error en la operación');
        setToastColor('danger');
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage('Error de conexión');
      setToastColor('danger');
      setShowToast(true);
    }
  };

  const handleDelete = (product: Product) => {
    setProductToDelete(product);
    setShowDeleteAlert(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    try {
      const response = await fetch(`/api/products/${productToDelete.id}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      
      if (result.success) {
        setToastMessage('¡Producto eliminado!');
        setToastColor('success');
        setShowToast(true);
        fetchProducts();
      } else {
        setToastMessage(result.error || 'Error al eliminar');
        setToastColor('danger');
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage('Error de conexión');
      setToastColor('danger');
      setShowToast(true);
    }
    setProductToDelete(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStockColor = (stock: number): 'danger' | 'warning' | 'success' => {
    if (stock === 0) return 'danger';
    if (stock < 10) return 'warning';
    return 'success';
  };

  const getStockText = (stock: number) => {
    if (stock === 0) return 'Sin stock';
    if (stock < 10) return 'Stock bajo';
    return `${stock} unidades`;
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchText.toLowerCase()) ||
    product.category.toLowerCase().includes(searchText.toLowerCase())
  );

  if (loading) {
    return (
      <IonPage>
        <IonHeader className="ios-header">
          <IonToolbar>
            <IonTitle className="ios-title">Catálogo</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '60vh',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <IonSpinner name="dots" color="primary" />
            <p style={{ color: 'var(--ion-color-medium)', fontSize: '14px' }}>
              Cargando productos...
            </p>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader className="ios-header">
        <IonToolbar>
          <IonTitle className="ios-title">Catálogo</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large" className="ios-title">Catálogo</IonTitle>
          </IonToolbar>
        </IonHeader>

        {/* Search Bar */}
        <IonSearchbar
          value={searchText}
          debounce={500}
          onIonInput={(e) => setSearchText(e.detail.value!)}
          placeholder="Buscar productos..."
          style={{ 
            padding: '16px',
            '--background': 'white',
            '--border-radius': '12px',
            margin: '16px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
          }}
        />

        {/* Add Product Button */}
        <div style={{ padding: '0 16px 16px' }}>
          <IonButton 
            expand="block" 
            fill="solid" 
            color="primary"
            className="ios-button"
            onClick={() => openModal()}
          >
            <IonIcon icon={addOutline} slot="start" />
            Agregar Producto
          </IonButton>
        </div>

        {/* Products List */}
        {filteredProducts.length === 0 ? (
          <div style={{ 
            padding: '40px 20px', 
            textAlign: 'center',
            color: 'var(--ion-color-medium)'
          }}>
            <IonIcon icon={cubeOutline} style={{ fontSize: '64px', marginBottom: '16px' }} />
            <h3>No hay productos</h3>
            <p>Agrega tu primer producto para comenzar</p>
          </div>
        ) : (
          <IonList className="ios-list">
            {filteredProducts.map((product) => (
              <IonCard key={product.id} className="ios-card">
                <IonCardContent style={{ padding: '16px' }}>
                  <IonGrid>
                    <IonRow>
                      <IonCol size="8">
                        <h2 style={{ 
                          margin: '0 0 8px 0', 
                          color: 'var(--ion-color-primary)',
                          fontSize: '18px',
                          fontWeight: '600'
                        }}>
                          {product.name}
                        </h2>
                        <p style={{ 
                          margin: '0 0 4px 0', 
                          color: 'var(--ion-color-medium)',
                          fontSize: '14px'
                        }}>
                          SKU: {product.sku} • {product.category}
                        </p>
                        {product.description && (
                          <p style={{ 
                            margin: '0 0 8px 0', 
                            color: 'var(--ion-text-color)',
                            fontSize: '14px',
                            lineHeight: '1.4'
                          }}>
                            {product.description}
                          </p>
                        )}
                        
                        {/* Specs */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                          {product.weight_grams > 0 && (
                            <IonChip style={{ fontSize: '12px', height: '24px' }}>
                              <IonIcon icon={scaleOutline} />
                              <span>{product.weight_grams}g</span>
                            </IonChip>
                          )}
                          {product.print_time_hours > 0 && (
                            <IonChip style={{ fontSize: '12px', height: '24px' }}>
                              <IonIcon icon={timeOutline} />
                              <span>{product.print_time_hours}h</span>
                            </IonChip>
                          )}
                          {product.color && (
                            <IonChip style={{ fontSize: '12px', height: '24px' }}>
                              <IonIcon icon={colorPaletteOutline} />
                              <span>{product.color}</span>
                            </IonChip>
                          )}
                        </div>

                        {/* Price */}
                        <div style={{ marginTop: '8px' }}>
                          <span className="price-display">
                            {formatCurrency(product.final_price)}
                          </span>
                          <div className="price-details">
                            Base: {formatCurrency(product.base_price)} • IVA: {product.tax_rate}%
                          </div>
                        </div>
                      </IonCol>
                      
                      <IonCol size="4" style={{ textAlign: 'right' }}>
                        {/* Stock Badge */}
                        <IonBadge 
                          color={getStockColor(product.current_stock)}
                          style={{ 
                            marginBottom: '12px',
                            display: 'block',
                            padding: '8px',
                            borderRadius: '8px'
                          }}
                        >
                          {getStockText(product.current_stock)}
                        </IonBadge>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <IonButton 
                            fill="outline" 
                            size="small"
                            color="primary"
                            className="ios-button"
                            onClick={() => openModal(product)}
                          >
                            <IonIcon icon={createOutline} slot="icon-only" />
                          </IonButton>
                          <IonButton 
                            fill="outline" 
                            size="small"
                            color="danger"
                            className="ios-button"
                            onClick={() => handleDelete(product)}
                          >
                            <IonIcon icon={trashOutline} slot="icon-only" />
                          </IonButton>
                        </div>
                      </IonCol>
                    </IonRow>
                  </IonGrid>
                </IonCardContent>
              </IonCard>
            ))}
          </IonList>
        )}

        {/* Modal para crear/editar producto */}
        <IonModal isOpen={showModal} onDidDismiss={closeModal}>
          <IonHeader>
            <IonToolbar>
              <IonTitle className="ios-title">
                {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
              </IonTitle>
              <IonButton 
                slot="end" 
                fill="clear" 
                onClick={closeModal}
              >
                Cerrar
              </IonButton>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <div style={{ padding: '16px' }}>
              {/* Información básica */}
              <IonItem className="ios-form-item">
                <IonLabel position="stacked">SKU *</IonLabel>
                <IonInput
                  value={formData.sku}
                  onIonInput={(e) => setFormData({...formData, sku: e.detail.value!})}
                  placeholder="Ej: LAM-LOT-M"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Nombre del producto *</IonLabel>
                <IonInput
                  value={formData.name}
                  onIonInput={(e) => setFormData({...formData, name: e.detail.value!})}
                  placeholder="Ej: Lámpara Loto Mediana"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Categoría</IonLabel>
                <IonInput
                  value={formData.category}
                  onIonInput={(e) => setFormData({...formData, category: e.detail.value!})}
                  placeholder="Ej: Lamp, Planter, Décor"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Descripción</IonLabel>
                <IonTextarea
                  value={formData.description}
                  onIonInput={(e) => setFormData({...formData, description: e.detail.value!})}
                  placeholder="Descripción del producto"
                  rows={3}
                />
              </IonItem>

              {/* Especificaciones de impresión 3D */}
              <h3 style={{ 
                margin: '24px 0 16px 16px', 
                color: 'var(--ion-color-primary)',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                Especificaciones de Impresión
              </h3>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Peso (gramos) *</IonLabel>
                <IonInput
                  type="number"
                  value={formData.weight_grams}
                  onIonInput={(e) => setFormData({...formData, weight_grams: e.detail.value!})}
                  placeholder="250"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Tiempo de impresión (horas) *</IonLabel>
                <IonInput
                  type="number"
                  step="0.5"
                  value={formData.print_time_hours}
                  onIonInput={(e) => setFormData({...formData, print_time_hours: e.detail.value!})}
                  placeholder="8.0"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Dimensiones</IonLabel>
                <IonInput
                  value={formData.size_dimensions}
                  onIonInput={(e) => setFormData({...formData, size_dimensions: e.detail.value!})}
                  placeholder="120mm x 80mm x 150mm"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Color</IonLabel>
                <IonInput
                  value={formData.color}
                  onIonInput={(e) => setFormData({...formData, color: e.detail.value!})}
                  placeholder="Blanco, Gris, Rojo"
                />
              </IonItem>

              {/* Enlaces */}
              <h3 style={{ 
                margin: '24px 0 16px 16px', 
                color: 'var(--ion-color-primary)',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                Archivos
              </h3>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Enlace STL</IonLabel>
                <IonInput
                  value={formData.stl_link}
                  onIonInput={(e) => setFormData({...formData, stl_link: e.detail.value!})}
                  placeholder="https://..."
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Enlace G-code</IonLabel>
                <IonInput
                  value={formData.gcode_link}
                  onIonInput={(e) => setFormData({...formData, gcode_link: e.detail.value!})}
                  placeholder="https://..."
                />
              </IonItem>

              {/* Precio y stock */}
              <h3 style={{ 
                margin: '24px 0 16px 16px', 
                color: 'var(--ion-color-primary)',
                fontSize: '16px',
                fontWeight: '600'
              }}>
                Precio y Stock
              </h3>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Precio base (ARS) *</IonLabel>
                <IonInput
                  type="number"
                  value={formData.base_price}
                  onIonInput={(e) => setFormData({...formData, base_price: e.detail.value!})}
                  placeholder="10000"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">IVA (%)</IonLabel>
                <IonInput
                  type="number"
                  step="0.1"
                  value={formData.tax_rate}
                  onIonInput={(e) => setFormData({...formData, tax_rate: e.detail.value!})}
                  placeholder="21"
                />
              </IonItem>

              <IonItem className="ios-form-item">
                <IonLabel position="stacked">Stock actual</IonLabel>
                <IonInput
                  type="number"
                  value={formData.current_stock}
                  onIonInput={(e) => setFormData({...formData, current_stock: e.detail.value!})}
                  placeholder="0"
                />
              </IonItem>

              {/* Buttons */}
              <div style={{ padding: '24px 0', display: 'flex', gap: '12px' }}>
                <IonButton 
                  expand="block" 
                  fill="outline" 
                  color="medium"
                  className="ios-button"
                  onClick={closeModal}
                >
                  Cancelar
                </IonButton>
                <IonButton 
                  expand="block" 
                  fill="solid" 
                  color="primary"
                  className="ios-button"
                  onClick={handleSave}
                  disabled={!formData.sku || !formData.name}
                >
                  {editingProduct ? 'Actualizar' : 'Crear'}
                </IonButton>
              </div>
            </div>
          </IonContent>
        </IonModal>

        {/* Delete Alert */}
        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header="Confirmar eliminación"
          message={`¿Estás seguro de que quieres eliminar "${productToDelete?.name}"?`}
          buttons={[
            {
              text: 'Cancelar',
              role: 'cancel',
            },
            {
              text: 'Eliminar',
              role: 'destructive',
              handler: confirmDelete,
            },
          ]}
        />

        {/* Toast */}
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          color={toastColor}
        />
      </IonContent>
    </IonPage>
  );
};

export default Products;