import React, { useEffect, useState } from 'react';
import { IonPage, IonContent } from '@ionic/react';
import { axiosClient } from '../../services/axios.service';
import AppHeader from '../../components/AppHeader';

type Fare = { id:string; type:'general'|'estudiante'|'adulto_mayor'|'integrado'; price:number; currency?:string; lastUpdated:string; notes?:string; };

export default function Fares(){
  const [fares, setFares] = useState<Fare[]>([]);
  useEffect(()=>{ axiosClient.get('/fares').then(r => setFares(r.data || [])); },[]);
  const label = (t: Fare['type']) => ({general:'General', estudiante:'Estudiante', adulto_mayor:'Adulto mayor', integrado:'Integrado'}[t]);
  return (
    <IonPage>
      <AppHeader title="Tarifas" />
      <IonContent className="ion-padding c7-bg">
        <div className="c7-card">
          <ul className="c7-list-plain">
            {fares.map(f => (
              <li key={f.id}>
                <b>{label(f.type)}</b>: {f.price.toLocaleString()} {f.currency || 'COP'} <small>({new Date(f.lastUpdated).toLocaleDateString()})</small>
                {f.notes && <div className="muted">{f.notes}</div>}
              </li>
            ))}
          </ul>
        </div>
      </IonContent>
    </IonPage>
  );
}
