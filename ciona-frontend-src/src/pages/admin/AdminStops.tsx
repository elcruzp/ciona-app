import React, { useEffect, useState } from 'react';
import { IonItem, IonInput, IonButton, IonList, IonLabel } from '@ionic/react';
import { axiosClient } from '../../services/axios.service';
type Stop = { id:string; code:string; name:string; lat:number; lng:number; neighborhood?:string; };

export default function AdminStops(){
  const [items,setItems] = useState<Stop[]>([]);
  const [form,setForm] = useState<Partial<Stop>>({ code:'', name:'', lat:2.94, lng:-75.28, neighborhood:'' });
  const load = ()=> axiosClient.get('/stops').then(r=>setItems(r.data || []));
  useEffect(()=>{ load(); },[]);
  const create = async ()=>{ await axiosClient.post('/admin/stops', form); setForm({ code:'', name:'', lat:2.94, lng:-75.28, neighborhood:'' }); load(); };
  const remove = async (id:string)=>{ await axiosClient.delete(`/admin/stops/${id}`); load(); };

  return (
    <section>
      <h2>Paraderos</h2>
      <div className="grid2 gap">
        <IonInput placeholder="Código (ST-001)" value={form.code||''} onIonChange={(e:any)=>setForm({...form, code:e.detail.value})}/>
        <IonInput placeholder="Nombre" value={form.name||''} onIonChange={(e:any)=>setForm({...form, name:e.detail.value})}/>
        <IonInput placeholder="Lat" type="number" value={form.lat||0} onIonChange={(e:any)=>setForm({...form, lat:Number(e.detail.value)})}/>
        <IonInput placeholder="Lng" type="number" value={form.lng||0} onIonChange={(e:any)=>setForm({...form, lng:Number(e.detail.value)})}/>
        <IonInput placeholder="Barrio" value={form.neighborhood||''} onIonChange={(e:any)=>setForm({...form, neighborhood:e.detail.value})}/>
        <IonButton onClick={create}>Crear</IonButton>
      </div>
      <IonList className="c7-list mt-2">
        {items.map(s => (
          <IonItem key={s.id} className="c7-item">
            <IonLabel><b>{s.name}</b> <small>({s.code})</small> · {s.neighborhood}</IonLabel>
            <IonButton color="danger" slot="end" onClick={()=>remove(s.id)}>Eliminar</IonButton>
          </IonItem>
        ))}
      </IonList>
    </section>
  );
}
