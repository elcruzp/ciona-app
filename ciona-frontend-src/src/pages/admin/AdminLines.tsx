import React, { useEffect, useState } from 'react';
import { IonItem, IonInput, IonButton, IonList, IonLabel, IonBadge } from '@ionic/react';
import { axiosClient } from '../../services/axios.service';
type Line = { id:string; code:string; name:string; color?:string; };
export default function AdminLines(){
  const [items,setItems] = useState<Line[]>([]);
  const [form,setForm] = useState<{code:string; name:string; color?:string}>({code:'',name:'',color:'#2d7'});
  const load = ()=> axiosClient.get('/lines').then(r=>setItems(r.data || []));
  useEffect(()=>{ load(); },[]);
  const create = async ()=>{ await axiosClient.post('/lines', form); setForm({code:'',name:'',color:'#2d7'}); load(); };
  const remove = async (id:string)=>{ await axiosClient.delete(`/lines/${id}`); load(); };

  return (
    <section>
      <h2>Líneas</h2>
      <div className="row gap wrap">
        <IonInput placeholder="Código (A1)" value={form.code} onIonChange={(e:any)=>setForm({...form,code:e.detail.value})}/>
        <IonInput placeholder="Nombre" value={form.name} onIonChange={(e:any)=>setForm({...form,name:e.detail.value})}/>
        <input type="color" value={form.color} onChange={(e)=>setForm({...form, color:e.target.value})}/>
        <IonButton onClick={create}>Crear</IonButton>
      </div>
      <IonList className="c7-list mt-2">
        {items.map(l => (
          <IonItem key={l.id} className="c7-item">
            <IonBadge className="c7-badge" style={{background:l.color||'#444'}}>{l.code}</IonBadge>
            <IonLabel>{l.name}</IonLabel>
            <IonButton color="danger" slot="end" onClick={()=>remove(l.id)}>Eliminar</IonButton>
          </IonItem>
        ))}
      </IonList>
    </section>
  );
}
