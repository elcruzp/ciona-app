import React, { useState } from 'react';
import { IonPage, IonContent, IonInput, IonButton } from '@ionic/react';
import { axiosClient } from '../../services/axios.service';
import AppHeader from '../../components/AppHeader';

type Line = { id:string; code:string; name:string; };
type Stop = { id:string; code:string; name:string; neighborhood?:string; };

export default function Search(){
  const [q, setQ] = useState('');
  const [lines, setLines] = useState<Line[]>([]);
  const [stops, setStops] = useState<Stop[]>([]);

  const go = async () => {
    const { data } = await axiosClient.get(`/search?q=${encodeURIComponent(q)}`);
    setLines(data?.lines || []);
    setStops(data?.stops || []);
  };

  return (
    <IonPage>
      <AppHeader title="Buscar" />
      <IonContent className="ion-padding c7-bg">
        <div className="row gap">
          <IonInput value={q} onIonChange={(e:any)=>setQ(e.detail.value)} placeholder="Línea, paradero, barrio…" />
          <IonButton onClick={go}>Buscar</IonButton>
        </div>

        {lines.length>0 && <h2 className="mt-2">Líneas</h2>}
        <ul className="c7-list-plain">
          {lines.map(l => <li key={l.id}><b>{l.code}</b> {l.name}</li>)}
        </ul>

        {stops.length>0 && <h2 className="mt-2">Paraderos</h2>}
        <ul className="c7-list-plain">
          {stops.map(s => <li key={s.id}><b>{s.name}</b> <small>({s.code})</small> {s.neighborhood && <>· {s.neighborhood}</>}</li>)}
        </ul>
      </IonContent>
    </IonPage>
  );
}
