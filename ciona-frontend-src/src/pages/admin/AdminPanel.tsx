import React from 'react';
import { IonPage, IonContent } from '@ionic/react';
import AppHeader from '../../components/AppHeader';
import AdminLines from './AdminLines';
import AdminStops from './AdminStops';

export default function AdminPanel(){
  return (
    <IonPage>
      <AppHeader title="Panel Admin" backTo="/tabs/lines" />
      <IonContent className="ion-padding c7-bg">
        <AdminLines />
        <hr className="mt-3 mb-3"/>
        <AdminStops />
      </IonContent>
    </IonPage>
  );
}
