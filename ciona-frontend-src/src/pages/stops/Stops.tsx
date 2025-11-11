import React, { useEffect, useState } from 'react';
import { IonPage, IonContent, IonItem, IonLabel, IonList, IonInput, IonButton } from '@ionic/react';
import { axiosClient } from '../../services/axios.service';
import AppHeader from '../../components/AppHeader';

type Stop = { id:string; code:string; name:string; neighborhood?:string; };

export default function Stops(){
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Stop[]>([]);

  const load = async (term?: string) => {
    const url = term ? `/stops?q=${encodeURIComponent(term)}` : '/stops';
    const { data } = await axiosClient.get(url);
    setItems(data || []);
  };

  useEffect(()=>{ load(); },[]);

  return (
    <IonPage>
      <AppHeader title="Paraderos" />
      <IonContent className="ion-padding c7-bg">
        <div className="row gap">
          <IonInput placeholder="Buscar por nombre, código o barrio" value={q} onIonChange={(e:any)=>setQ(e.detail.value)} />
          <IonButton onClick={()=>load(q)}>Buscar</IonButton>
        </div>
        <IonList className="c7-list mt-2">
          {items.map(s => (
            <IonItem key={s.id} className="c7-item">
              <IonLabel>
                <b>{s.name}</b> <small>({s.code})</small>
                {s.neighborhood && <span> · {s.neighborhood}</span>}
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
}
