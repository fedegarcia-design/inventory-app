import React from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonChip
} from '@ionic/react';
import {
  informationCircleOutline,
  settingsOutline,
  helpCircleOutline,
  documentTextOutline,
  codeOutline,
  serverOutline,
  globeOutline,
  phonePortraitOutline,
  checkmarkCircleOutline
} from 'ionicons/icons';

const Settings: React.FC = () => {
  const appInfo = {
    name: 'Inventory Management System',
    version: '1.0.0',
    description: 'A responsive web application for managing product catalog, stock, costs, and sales with an iOS-inspired design.',
    features: [
      'Product Catalog Management',
      'Real-time Stock Tracking',
      'Sales Recording & History',
      'Cost Tracking & Analytics',
      'Dashboard with Key Metrics',
      'iOS-style Responsive Design',
      'Containerized Deployment'
    ],
    techStack: [
      'Frontend: Ionic + React',
      'Backend: Flask + SQLite',
      'Database: SQLite',
      'Containerization: Docker',
      'Deployment: AWS Ready'
    ]
  };

  const handleExportData = () => {
    // This would typically trigger a data export
    console.log('Export data functionality would be implemented here');
  };

  const handleBackup = () => {
    // This would typically trigger a database backup
    console.log('Backup functionality would be implemented here');
  };

  const handleReset = () => {
    // This would typically reset the application
    console.log('Reset functionality would be implemented here');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Settings</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent>
        {/* App Information */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={informationCircleOutline} style={{ marginRight: '8px' }} />
              App Information
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <h2>{appInfo.name}</h2>
            <p style={{ color: 'var(--ion-color-medium)' }}>{appInfo.description}</p>
            <IonChip color="primary">Version {appInfo.version}</IonChip>
          </IonCardContent>
        </IonCard>

        {/* Features */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={settingsOutline} style={{ marginRight: '8px' }} />
              Features
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList>
              {appInfo.features.map((feature, index) => (
                <IonItem key={index} lines="none">
                  <IonIcon icon={checkmarkCircleOutline} slot="start" color="success" />
                  <IonLabel>{feature}</IonLabel>
                </IonItem>
              ))}
            </IonList>
          </IonCardContent>
        </IonCard>

        {/* Tech Stack */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={codeOutline} style={{ marginRight: '8px' }} />
              Technology Stack
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonGrid>
              <IonRow>
                {appInfo.techStack.map((tech, index) => (
                  <IonCol key={index} size="12" sizeMd="6">
                    <IonChip color="secondary" style={{ margin: '4px' }}>
                      {tech}
                    </IonChip>
                  </IonCol>
                ))}
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>

        {/* Data Management */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={serverOutline} style={{ marginRight: '8px' }} />
              Data Management
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList>
              <IonItem button onClick={handleExportData}>
                <IonIcon icon={documentTextOutline} slot="start" color="primary" />
                <IonLabel>Export Data</IonLabel>
              </IonItem>
              <IonItem button onClick={handleBackup}>
                <IonIcon icon={serverOutline} slot="start" color="warning" />
                <IonLabel>Create Backup</IonLabel>
              </IonItem>
              <IonItem button onClick={handleReset}>
                <IonIcon icon={settingsOutline} slot="start" color="danger" />
                <IonLabel>Reset Application</IonLabel>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>

        {/* System Status */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={globeOutline} style={{ marginRight: '8px' }} />
              System Status
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList>
              <IonItem>
                <IonIcon icon={serverOutline} slot="start" color="success" />
                <IonLabel>
                  <h3>Backend API</h3>
                  <p>Running</p>
                </IonLabel>
                <IonChip slot="end" color="success">Online</IonChip>
              </IonItem>
              <IonItem>
                <IonIcon icon={phonePortraitOutline} slot="start" color="success" />
                <IonLabel>
                  <h3>Frontend App</h3>
                  <p>Running</p>
                </IonLabel>
                <IonChip slot="end" color="success">Online</IonChip>
              </IonItem>
              <IonItem>
                <IonIcon icon={serverOutline} slot="start" color="success" />
                <IonLabel>
                  <h3>Database</h3>
                  <p>SQLite</p>
                </IonLabel>
                <IonChip slot="end" color="success">Connected</IonChip>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>

        {/* Help & Support */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={helpCircleOutline} style={{ marginRight: '8px' }} />
              Help & Support
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList>
              <IonItem button>
                <IonIcon icon={documentTextOutline} slot="start" color="primary" />
                <IonLabel>Documentation</IonLabel>
              </IonItem>
              <IonItem button>
                <IonIcon icon={helpCircleOutline} slot="start" color="secondary" />
                <IonLabel>FAQ</IonLabel>
              </IonItem>
              <IonItem button>
                <IonIcon icon={globeOutline} slot="start" color="tertiary" />
                <IonLabel>Contact Support</IonLabel>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>

        {/* Deployment Info */}
        <IonCard className="ios-card" style={{ margin: '16px' }}>
          <IonCardHeader>
            <IonCardTitle>
              <IonIcon icon={globeOutline} style={{ marginRight: '8px' }} />
              Deployment Information
            </IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p><strong>Environment:</strong> Development</p>
            <p><strong>Containerized:</strong> Yes (Docker)</p>
            <p><strong>Database:</strong> SQLite (Local)</p>
            <p><strong>API Endpoint:</strong> http://localhost:5000</p>
            <p><strong>Frontend:</strong> http://localhost</p>
            <p><strong>Ready for AWS:</strong> Yes</p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Settings; 