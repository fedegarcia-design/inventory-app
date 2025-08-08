import React from 'react';
import { IonApp, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, IonIcon, IonLabel } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { 
  homeOutline, 
  cubeOutline, 
  cartOutline, 
  analyticsOutline, 
  settingsOutline 
} from 'ionicons/icons';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';

// Import pages
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Sales from './pages/Sales';
import Costs from './pages/Costs';
import Settings from './pages/Settings';

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Dashboard />
          <Products />
          <Sales />
          <Costs />
          <Settings />
        </IonRouterOutlet>
        
        <IonTabBar slot="bottom">
          <IonTabButton tab="dashboard" href="/dashboard">
            <IonIcon aria-hidden="true" icon={homeOutline} />
            <IonLabel>Dashboard</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="products" href="/products">
            <IonIcon aria-hidden="true" icon={cubeOutline} />
            <IonLabel>Products</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="sales" href="/sales">
            <IonIcon aria-hidden="true" icon={cartOutline} />
            <IonLabel>Sales</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="costs" href="/costs">
            <IonIcon aria-hidden="true" icon={analyticsOutline} />
            <IonLabel>Costs</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="settings" href="/settings">
            <IonIcon aria-hidden="true" icon={settingsOutline} />
            <IonLabel>Settings</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App; 