import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  IonModal,
  IonHeader as ModalHeader,
  IonToolbar as ModalToolbar,
  IonTitle as ModalTitle,
  IonContent as ModalContent,
  IonItem as ModalItem,
  IonLabel as ModalLabel,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonButtons,
  IonSearchbar,
  IonCard,
  IonCardContent,
  IonBadge,
  IonToast,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  IonChip,
  IonSegment,
  IonSegmentButton,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';
import {
  addOutline,
  closeOutline,
  saveOutline,
  cartOutline,
  personOutline,
  cardOutline,
  timeOutline,
  checkmarkCircleOutline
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
  current_stock: number;
}

interface Sale {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_amount: number;
  customer_name: string;
  payment_method: string;
  status: string;
  notes: string;
  created_at: string;
}

const Sales: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredSales, setFilteredSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState('success');
  const [selectedSegment, setSelectedSegment] = useState('history');

  // Form state
  const [formData, setFormData] = useState({
    product_id: '',
    quantity: '',
    unit_price: '',
    customer_name: '',
    payment_method: 'cash',
    notes: ''
  });

  const fetchSales = async () => {
    try {
      const response = await fetch('/api/sales');
      const result = await response.json();
      
      if (result.success) {
        setSales(result.data);
        setFilteredSales(result.data);
      } else {
        console.error('Failed to fetch sales:', result.error);
      }
    } catch (error) {
      console.error('Error fetching sales:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const result = await response.json();
      
      if (result.success) {
        setProducts(result.data);
      } else {
        console.error('Failed to fetch products:', result.error);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = sales.filter(sale =>
      sale.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.customer_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSales(filtered);
  }, [searchTerm, sales]);

  const handleRefresh = (event: CustomEvent) => {
    Promise.all([fetchSales(), fetchProducts()]).then(() => {
      event.detail.complete();
    });
  };

  const openModal = () => {
    setFormData({
      product_id: '',
      quantity: '',
      unit_price: '',
      customer_name: '',
      payment_method: 'cash',
      notes: ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleProductChange = (productId: string) => {
    const product = products.find(p => p.id === parseInt(productId));
    setFormData({
      ...formData,
      product_id: productId,
      unit_price: product ? product.final_price.toString() : ''
    });
  };

  const calculateTotal = () => {
    const quantity = parseFloat(formData.quantity) || 0;
    const unitPrice = parseFloat(formData.unit_price) || 0;
    return quantity * unitPrice;
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product_id: parseInt(formData.product_id),
          quantity: parseInt(formData.quantity),
          unit_price: parseFloat(formData.unit_price),
          customer_name: formData.customer_name,
          payment_method: formData.payment_method,
          notes: formData.notes
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setToastMessage('Sale recorded successfully!');
        setToastColor('success');
        setShowToast(true);
        closeModal();
        fetchSales();
        fetchProducts(); // Refresh products to update stock
      } else {
        setToastMessage(result.error || 'Operation failed');
        setToastColor('danger');
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage('Network error occurred');
      setToastColor('danger');
      setShowToast(true);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'danger';
      default: return 'medium';
    }
  };

  if (loading) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Sales</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
            <IonSpinner name="crescent" />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Sales</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <IonSegment value={selectedSegment} onIonChange={(e) => setSelectedSegment(e.detail.value as string)}>
          <IonSegmentButton value="history">
            <IonLabel>Sales History</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="new">
            <IonLabel>New Sale</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {selectedSegment === 'history' && (
          <>
            <IonSearchbar
              value={searchTerm}
              onIonInput={(e) => setSearchTerm(e.detail.value!)}
              placeholder="Search sales..."
              style={{ margin: '16px' }}
            />

            <IonList>
              {filteredSales.map((sale) => (
                <IonCard key={sale.id} className="ios-card">
                  <IonCardContent>
                    <IonItem lines="none">
                      <IonIcon icon={cartOutline} slot="start" color="primary" />
                      <IonLabel>
                        <h2>{sale.product_name}</h2>
                        <p>Quantity: {sale.quantity} × {formatCurrency(sale.unit_price)}</p>
                        {sale.customer_name && <p>Customer: {sale.customer_name}</p>}
                        <p>Payment: {sale.payment_method}</p>
                      </IonLabel>
                      <IonBadge slot="end" color={getStatusColor(sale.status)}>
                        {sale.status}
                      </IonBadge>
                    </IonItem>
                    
                    <IonItem lines="none">
                      <IonLabel>
                        <h3 style={{ color: 'var(--ion-color-success)' }}>
                          {formatCurrency(sale.total_amount)}
                        </h3>
                        <p>
                          <IonIcon icon={timeOutline} style={{ marginRight: '4px' }} />
                          {formatDate(sale.created_at)}
                        </p>
                      </IonLabel>
                      <IonIcon icon={checkmarkCircleOutline} slot="end" color="success" />
                    </IonItem>
                  </IonCardContent>
                </IonCard>
              ))}
            </IonList>
          </>
        )}

        {selectedSegment === 'new' && (
          <IonCard className="ios-card" style={{ margin: '16px' }}>
            <IonCardContent>
              <IonButton expand="block" onClick={openModal} size="large">
                <IonIcon icon={addOutline} slot="start" />
                Record New Sale
              </IonButton>
            </IonCardContent>
          </IonCard>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={openModal}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        {/* New Sale Modal */}
        <IonModal isOpen={showModal} onDidDismiss={closeModal}>
          <ModalHeader>
            <ModalToolbar>
              <ModalTitle>Record New Sale</ModalTitle>
              <IonButtons slot="end">
                <IonButton onClick={closeModal}>
                  <IonIcon icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </ModalToolbar>
          </ModalHeader>
          <ModalContent>
            <IonList>
              <ModalItem>
                <ModalLabel position="stacked">Product *</ModalLabel>
                <IonSelect
                  value={formData.product_id}
                  onIonChange={(e) => handleProductChange(e.detail.value)}
                  placeholder="Select product"
                >
                  {products.map((product) => (
                    <IonSelectOption key={product.id} value={product.id}>
                      {product.name} - {product.current_stock} in stock
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Quantity *</ModalLabel>
                <IonInput
                  type="number"
                  value={formData.quantity}
                  onIonInput={(e) => setFormData({...formData, quantity: e.detail.value!})}
                  placeholder="1"
                  min="1"
                />
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Unit Price *</ModalLabel>
                <IonInput
                  type="number"
                  value={formData.unit_price}
                  onIonInput={(e) => setFormData({...formData, unit_price: e.detail.value!})}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Customer Name</ModalLabel>
                <IonInput
                  value={formData.customer_name}
                  onIonInput={(e) => setFormData({...formData, customer_name: e.detail.value!})}
                  placeholder="Enter customer name"
                />
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Payment Method</ModalLabel>
                <IonSelect
                  value={formData.payment_method}
                  onIonChange={(e) => setFormData({...formData, payment_method: e.detail.value})}
                >
                  <IonSelectOption value="cash">Cash</IonSelectOption>
                  <IonSelectOption value="card">Card</IonSelectOption>
                  <IonSelectOption value="transfer">Bank Transfer</IonSelectOption>
                  <IonSelectOption value="other">Other</IonSelectOption>
                </IonSelect>
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Notes</ModalLabel>
                <IonTextarea
                  value={formData.notes}
                  onIonInput={(e) => setFormData({...formData, notes: e.detail.value!})}
                  placeholder="Additional notes..."
                  rows={3}
                />
              </ModalItem>
            </IonList>
            
            {/* Total Calculation */}
            <IonCard className="ios-card" style={{ margin: '16px' }}>
              <IonCardContent>
                <IonGrid>
                  <IonRow>
                    <IonCol size="6">
                      <h3>Total Amount:</h3>
                    </IonCol>
                    <IonCol size="6" style={{ textAlign: 'right' }}>
                      <h2 style={{ color: 'var(--ion-color-success)' }}>
                        {formatCurrency(calculateTotal())}
                      </h2>
                    </IonCol>
                  </IonRow>
                </IonGrid>
              </IonCardContent>
            </IonCard>
            
            <div style={{ padding: '16px' }}>
              <IonButton 
                expand="block" 
                onClick={handleSubmit}
                disabled={!formData.product_id || !formData.quantity || !formData.unit_price}
              >
                <IonIcon icon={saveOutline} slot="start" />
                Record Sale
              </IonButton>
            </div>
          </ModalContent>
        </IonModal>

        {/* Toast */}
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          color={toastColor}
          position="top"
        />
      </IonContent>
    </IonPage>
  );
};

export default Sales; 