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
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';
import {
  addOutline,
  closeOutline,
  saveOutline,
  analyticsOutline,
  calendarOutline,
  timeOutline,
  trendingDownOutline
} from 'ionicons/icons';

interface Product {
  id: number;
  name: string;
}

interface Cost {
  id: number;
  description: string;
  amount: number;
  category: string;
  product_id: number | null;
  product_name: string | null;
  date: string;
  created_at: string;
}

const Costs: React.FC = () => {
  const [costs, setCosts] = useState<Cost[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredCosts, setFilteredCosts] = useState<Cost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState('success');

  // Form state
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    product_id: '',
    date: new Date().toISOString().split('T')[0]
  });

  const fetchCosts = async () => {
    try {
      const response = await fetch('/api/costs');
      const result = await response.json();
      
      if (result.success) {
        setCosts(result.data);
        setFilteredCosts(result.data);
      } else {
        console.error('Failed to fetch costs:', result.error);
      }
    } catch (error) {
      console.error('Error fetching costs:', error);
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
    fetchCosts();
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = costs.filter(cost =>
      cost.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cost.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cost.product_name && cost.product_name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredCosts(filtered);
  }, [searchTerm, costs]);

  const handleRefresh = (event: CustomEvent) => {
    Promise.all([fetchCosts(), fetchProducts()]).then(() => {
      event.detail.complete();
    });
  };

  const openModal = () => {
    setFormData({
      description: '',
      amount: '',
      category: '',
      product_id: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/costs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: formData.description,
          amount: parseFloat(formData.amount),
          category: formData.category,
          product_id: formData.product_id ? parseInt(formData.product_id) : null,
          date: formData.date
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setToastMessage('Cost recorded successfully!');
        setToastColor('success');
        setShowToast(true);
        closeModal();
        fetchCosts();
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
      day: 'numeric'
    });
  };

  const getTotalCosts = () => {
    return costs.reduce((total, cost) => total + cost.amount, 0);
  };

  const getCategoryTotals = () => {
    const categoryTotals: { [key: string]: number } = {};
    costs.forEach(cost => {
      if (cost.category) {
        categoryTotals[cost.category] = (categoryTotals[cost.category] || 0) + cost.amount;
      }
    });
    return categoryTotals;
  };

  if (loading) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Costs</IonTitle>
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

  const categoryTotals = getCategoryTotals();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Costs</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        {/* Summary Cards */}
        <IonGrid>
          <IonRow>
            <IonCol size="12" sizeMd="6">
              <IonCard className="ios-card ios-gradient-danger">
                <IonCardContent>
                  <div style={{ textAlign: 'center', color: 'white' }}>
                    <IonIcon icon={trendingDownOutline} size="large" />
                    <h2>{formatCurrency(getTotalCosts())}</h2>
                    <p>Total Costs</p>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
            
            <IonCol size="12" sizeMd="6">
              <IonCard className="ios-card ios-gradient-warning">
                <IonCardContent>
                  <div style={{ textAlign: 'center', color: 'white' }}>
                    <IonIcon icon={analyticsOutline} size="large" />
                    <h2>{costs.length}</h2>
                    <p>Cost Entries</p>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>

          {/* Category Breakdown */}
          {Object.keys(categoryTotals).length > 0 && (
            <IonRow>
              <IonCol size="12">
                <IonCard className="ios-card">
                  <IonCardContent>
                    <h3>Costs by Category</h3>
                    <IonList>
                      {Object.entries(categoryTotals).map(([category, total]) => (
                        <IonItem key={category}>
                          <IonLabel>
                            <h3>{category}</h3>
                          </IonLabel>
                          <IonBadge slot="end" color="danger">
                            {formatCurrency(total)}
                          </IonBadge>
                        </IonItem>
                      ))}
                    </IonList>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
          )}
        </IonGrid>

        <IonSearchbar
          value={searchTerm}
          onIonInput={(e) => setSearchTerm(e.detail.value!)}
          placeholder="Search costs..."
          style={{ margin: '16px' }}
        />

        <IonList>
          {filteredCosts.map((cost) => (
            <IonCard key={cost.id} className="ios-card">
              <IonCardContent>
                <IonItem lines="none">
                  <IonIcon icon={analyticsOutline} slot="start" color="danger" />
                  <IonLabel>
                    <h2>{cost.description}</h2>
                    {cost.category && <p>Category: {cost.category}</p>}
                    {cost.product_name && <p>Product: {cost.product_name}</p>}
                    <p>
                      <IonIcon icon={calendarOutline} style={{ marginRight: '4px' }} />
                      {formatDate(cost.date)}
                    </p>
                  </IonLabel>
                  <IonBadge slot="end" color="danger">
                    {formatCurrency(cost.amount)}
                  </IonBadge>
                </IonItem>
              </IonCardContent>
            </IonCard>
          ))}
        </IonList>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={openModal}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>

        {/* Add Cost Modal */}
        <IonModal isOpen={showModal} onDidDismiss={closeModal}>
          <ModalHeader>
            <ModalToolbar>
              <ModalTitle>Add Cost Entry</ModalTitle>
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
                <ModalLabel position="stacked">Description *</ModalLabel>
                <IonInput
                  value={formData.description}
                  onIonInput={(e) => setFormData({...formData, description: e.detail.value!})}
                  placeholder="Enter cost description"
                />
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Amount *</ModalLabel>
                <IonInput
                  type="number"
                  value={formData.amount}
                  onIonInput={(e) => setFormData({...formData, amount: e.detail.value!})}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Category</ModalLabel>
                <IonInput
                  value={formData.category}
                  onIonInput={(e) => setFormData({...formData, category: e.detail.value!})}
                  placeholder="Enter category (e.g., Rent, Utilities, Supplies)"
                />
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Related Product (Optional)</ModalLabel>
                <IonSelect
                  value={formData.product_id}
                  onIonChange={(e) => setFormData({...formData, product_id: e.detail.value})}
                  placeholder="Select product"
                >
                  <IonSelectOption value="">None</IonSelectOption>
                  {products.map((product) => (
                    <IonSelectOption key={product.id} value={product.id}>
                      {product.name}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </ModalItem>
              
              <ModalItem>
                <ModalLabel position="stacked">Date</ModalLabel>
                <IonInput
                  type="date"
                  value={formData.date}
                  onIonInput={(e) => setFormData({...formData, date: e.detail.value!})}
                />
              </ModalItem>
            </IonList>
            
            <div style={{ padding: '16px' }}>
              <IonButton 
                expand="block" 
                onClick={handleSubmit}
                disabled={!formData.description || !formData.amount}
              >
                <IonIcon icon={saveOutline} slot="start" />
                Add Cost Entry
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

export default Costs; 