import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  IonChip,
  IonIcon,
  IonButton
} from '@ionic/react';
import {
  trendingUpOutline,
  cubeOutline,
  cartOutline,
  warningOutline,
  starOutline,
  refreshOutline,
  statsChartOutline
} from 'ionicons/icons';

interface DashboardData {
  total_products: number;
  total_stock_value: number;
  sales_today: number;
  revenue_today: number;
  sales_this_month: number;
  revenue_this_month: number;
  low_stock_products: Array<{
    id: number;
    name: string;
    current_stock: number;
  }>;
  top_products: Array<{
    name: string;
    total_sold: number;
  }>;
}

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/dashboard');
      if (!response.ok) {
        throw new Error('Error loading dashboard data');
      }
      const data = await response.json();
      setDashboardData(data.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = async (event: CustomEvent) => {
    await fetchDashboardData();
    event.detail.complete();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStockStatusClass = (stock: number) => {
    if (stock === 0) return 'stock-low';
    if (stock <= 5) return 'stock-medium';
    return 'stock-high';
  };

  const getStockStatusText = (stock: number) => {
    if (stock === 0) return 'Sin stock';
    if (stock <= 5) return 'Stock bajo';
    return 'Stock normal';
  };

  if (loading) {
    return (
      <IonPage>
        <IonHeader className="ios-header">
          <IonToolbar>
            <IonTitle className="ios-title">Dashboard</IonTitle>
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
              Cargando datos del dashboard...
            </p>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  if (error) {
    return (
      <IonPage>
        <IonHeader className="ios-header">
          <IonToolbar>
            <IonTitle className="ios-title">Dashboard</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '60vh',
            flexDirection: 'column',
            gap: '16px',
            padding: '20px'
          }}>
            <IonIcon icon={warningOutline} style={{ fontSize: '48px', color: 'var(--ion-color-danger)' }} />
            <h3 style={{ color: 'var(--ion-color-danger)', textAlign: 'center' }}>Error cargando datos</h3>
            <p style={{ color: 'var(--ion-color-medium)', textAlign: 'center' }}>{error}</p>
            <IonButton 
              fill="solid" 
              color="primary"
              className="ios-button"
              onClick={fetchDashboardData}
            >
              <IonIcon icon={refreshOutline} slot="start" />
              Reintentar
            </IonButton>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader className="ios-header">
        <IonToolbar>
          <IonTitle className="ios-title">Dashboard</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        {dashboardData && (
          <IonGrid>
            {/* Métricas principales */}
            <IonRow>
              <IonCol size="6">
                <IonCard className="ios-card ios-gradient-primary">
                  <IonCardContent style={{ padding: '20px', textAlign: 'center' }}>
                    <IonIcon icon={cubeOutline} style={{ fontSize: '32px', marginBottom: '8px' }} />
                    <h2 style={{ margin: '0', fontSize: '28px', fontWeight: 'bold' }}>
                      {dashboardData.total_products}
                    </h2>
                    <p style={{ margin: '4px 0 0 0', opacity: '0.9', fontSize: '14px' }}>
                      Productos totales
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              
              <IonCol size="6">
                <IonCard className="ios-card ios-gradient-success">
                  <IonCardContent style={{ padding: '20px', textAlign: 'center' }}>
                    <IonIcon icon={trendingUpOutline} style={{ fontSize: '32px', marginBottom: '8px' }} />
                    <h2 style={{ margin: '0', fontSize: '20px', fontWeight: 'bold' }}>
                      {formatCurrency(dashboardData.total_stock_value)}
                    </h2>
                    <p style={{ margin: '4px 0 0 0', opacity: '0.9', fontSize: '14px' }}>
                      Valor del stock
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>

            <IonRow>
              <IonCol size="6">
                <IonCard className="ios-card ios-gradient-warning">
                  <IonCardContent style={{ padding: '20px', textAlign: 'center' }}>
                    <IonIcon icon={cartOutline} style={{ fontSize: '32px', marginBottom: '8px' }} />
                    <h2 style={{ margin: '0', fontSize: '28px', fontWeight: 'bold' }}>
                      {dashboardData.sales_today}
                    </h2>
                    <p style={{ margin: '4px 0 0 0', opacity: '0.9', fontSize: '14px' }}>
                      Ventas hoy
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              
              <IonCol size="6">
                <IonCard className="ios-card ios-gradient-secondary">
                  <IonCardContent style={{ padding: '20px', textAlign: 'center' }}>
                    <IonIcon icon={statsChartOutline} style={{ fontSize: '32px', marginBottom: '8px' }} />
                    <h2 style={{ margin: '0', fontSize: '18px', fontWeight: 'bold' }}>
                      {formatCurrency(dashboardData.revenue_today)}
                    </h2>
                    <p style={{ margin: '4px 0 0 0', opacity: '0.9', fontSize: '14px' }}>
                      Ingresos hoy
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>

            {/* Métricas mensuales */}
            <IonRow>
              <IonCol size="12">
                <IonCard className="ios-card" style={{ background: 'white' }}>
                  <IonCardHeader>
                    <IonCardTitle style={{ color: 'var(--ion-color-primary)', fontSize: '18px' }}>
                      Resumen mensual
                    </IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                    <IonGrid>
                      <IonRow>
                        <IonCol size="6" style={{ textAlign: 'center' }}>
                          <h3 style={{ color: 'var(--ion-color-primary)', margin: '0', fontSize: '24px' }}>
                            {dashboardData.sales_this_month}
                          </h3>
                          <p style={{ color: 'var(--ion-color-medium)', margin: '4px 0', fontSize: '14px' }}>
                            Ventas este mes
                          </p>
                        </IonCol>
                        <IonCol size="6" style={{ textAlign: 'center' }}>
                          <h3 style={{ color: 'var(--ion-color-primary)', margin: '0', fontSize: '20px' }}>
                            {formatCurrency(dashboardData.revenue_this_month)}
                          </h3>
                          <p style={{ color: 'var(--ion-color-medium)', margin: '4px 0', fontSize: '14px' }}>
                            Ingresos este mes
                          </p>
                        </IonCol>
                      </IonRow>
                    </IonGrid>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>

            {/* Stock bajo */}
            {dashboardData.low_stock_products && dashboardData.low_stock_products.length > 0 && (
              <IonRow>
                <IonCol size="12">
                  <IonCard className="ios-card" style={{ background: 'white' }}>
                    <IonCardHeader>
                      <IonCardTitle style={{ 
                        color: 'var(--ion-color-danger)', 
                        fontSize: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <IonIcon icon={warningOutline} />
                        Stock bajo
                      </IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent style={{ padding: '0 16px 16px 16px' }}>
                      <IonList className="ios-list" style={{ background: 'transparent' }}>
                        {dashboardData.low_stock_products.slice(0, 5).map((product) => (
                          <IonItem key={product.id} style={{ 
                            '--background': 'transparent',
                            margin: '4px 0',
                            borderRadius: '8px',
                            border: '1px solid var(--ion-color-light)'
                          }}>
                            <IonLabel>
                              <h3 style={{ color: 'var(--ion-text-color)', fontSize: '16px' }}>
                                {product.name}
                              </h3>
                            </IonLabel>
                            <IonBadge 
                              className={getStockStatusClass(product.current_stock)}
                              slot="end"
                              style={{ padding: '8px 12px' }}
                            >
                              {product.current_stock} unidades
                            </IonBadge>
                          </IonItem>
                        ))}
                      </IonList>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              </IonRow>
            )}

            {/* Productos más vendidos */}
            {dashboardData.top_products && dashboardData.top_products.length > 0 && (
              <IonRow>
                <IonCol size="12">
                  <IonCard className="ios-card" style={{ background: 'white' }}>
                    <IonCardHeader>
                      <IonCardTitle style={{ 
                        color: 'var(--ion-color-success)', 
                        fontSize: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <IonIcon icon={starOutline} />
                        Más vendidos
                      </IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent style={{ padding: '0 16px 16px 16px' }}>
                      <IonList className="ios-list" style={{ background: 'transparent' }}>
                        {(dashboardData.top_products || []).slice(0, 3).map((product, index) => (
                          <IonItem key={index} style={{ 
                            '--background': 'transparent',
                            margin: '4px 0',
                            borderRadius: '8px',
                            border: '1px solid var(--ion-color-light)'
                          }}>
                            <IonLabel>
                              <h3 style={{ color: 'var(--ion-text-color)', fontSize: '16px' }}>
                                {product.name}
                              </h3>
                            </IonLabel>
                            <IonChip 
                              color="success" 
                              style={{ 
                                '--background': 'var(--ion-color-success)',
                                '--color': 'white',
                                fontWeight: '600'
                              }}
                            >
                              {product.total_sold} vendidos
                            </IonChip>
                          </IonItem>
                        ))}
                      </IonList>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              </IonRow>
            )}
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;