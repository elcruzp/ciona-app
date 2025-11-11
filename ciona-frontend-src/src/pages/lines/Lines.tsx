import React, { useEffect, useState } from 'react';
import { IonPage, IonContent, IonList, IonItem, IonLabel, IonBadge } from '@ionic/react';
import { useHistory } from 'react-router';
import { axiosClient } from '../../services/axios.service';
import AppHeader from '../../components/AppHeader';

type Line = { id: string; code: string; name: string; color?: string; };

export default function Lines(){
  const [items, setItems] = useState<Line[]>([]);
  const history = useHistory();

  useEffect(()=>{
    axiosClient.get('/lines').then(r => setItems(r.data));
  },[]);

  return (
    <IonPage>
      <AppHeader title="Líneas" />
      <IonContent className="ion-padding c7-bg">
        <IonList className="c7-list">
          {items.map(l => (
            <IonItem key={l.id} button onClick={()=>history.push(`/lines/${l.id}`)} className="c7-item">
              <IonBadge color="medium" className="c7-badge" style={{background: l.color || '#34495e'}}>{l.code}</IonBadge>
              <IonLabel>{l.name}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
