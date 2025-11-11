import React from 'react';
import { IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel, IonPage } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { busOutline, pinOutline, searchOutline, cashOutline } from 'ionicons/icons';
import Lines from './lines/Lines';
import Stops from './stops/Stops';
import Search from './search/Search';
import Fares from './fares/Fares';

export default function HomeTabs(){
  return (
    <IonPage>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/tabs/lines" component={Lines} />
          <Route exact path="/tabs/stops" component={Stops} />
          <Route exact path="/tabs/search" component={Search} />
          <Route exact path="/tabs/fares" component={Fares} />
          <Route exact path="/tabs">
            <Redirect to="/tabs/lines" />
          </Route>
        </IonRouterOutlet>

        <IonTabBar slot="bottom" className="c7-tabbar">
          <IonTabButton tab="lines" href="/tabs/lines">
            <IonIcon icon={busOutline} />
            <IonLabel>Líneas</IonLabel>
          </IonTabButton>
          <IonTabButton tab="stops" href="/tabs/stops">
            <IonIcon icon={pinOutline} />
            <IonLabel>Paraderos</IonLabel>
          </IonTabButton>
          <IonTabButton tab="search" href="/tabs/search">
            <IonIcon icon={searchOutline} />
            <IonLabel>Buscar</IonLabel>
          </IonTabButton>
          <IonTabButton tab="fares" href="/tabs/fares">
            <IonIcon icon={cashOutline} />
            <IonLabel>Tarifas</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonPage>
  );
}
