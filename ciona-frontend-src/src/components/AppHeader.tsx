import React from 'react';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonImg } from '@ionic/react';
import { logOutOutline, arrowBackOutline } from 'ionicons/icons';
import logo from '../assets/logo.svg';
import { useHistory } from 'react-router';
import { logout } from '../utils/logout';

export default function AppHeader({ title = 'CIONA', backTo }: { title?: string; backTo?: string }) {
  const history = useHistory();
  return (
    <IonHeader class="c7-header">
      <IonToolbar>
        <IonButtons slot="start">
          {backTo && (
            <IonButton onClick={() => history.push(backTo)}>
              <IonIcon icon={arrowBackOutline} />
            </IonButton>
          )}
        </IonButtons>
        <IonTitle class="c7-title">
          <IonImg src={logo} alt="CIONA" class="c7-logo" />
          <span>{title}</span>
        </IonTitle>
        <IonButtons slot="end">
          <IonButton onClick={() => logout(history)}>
            <IonIcon icon={logOutOutline} />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
}
