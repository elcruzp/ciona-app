import React, { useEffect, useState } from 'react';
import { IonPage, IonContent } from '@ionic/react';
import { useParams } from 'react-router';
import { axiosClient } from '../../services/axios.service';
import AppHeader from '../../components/AppHeader';

type Line = { id: string; code: string; name: string; color?: string; };
type RouteT = { id: string; direction: 'ida'|'vuelta'; stopIds: string[]; notes?: string; };
type Schedule = { id:string; weekday:'L-V'|'S'|'D-F'; firstTime:string; lastTime:string; frequencyMin:number; };
type Stop = { id:string; code:string; name:string; neighborhood?:string; };

export default function LineDetail(){
  const { id } = useParams<{id:string}>();
  const [line, setLine] = useState<Line | null>(null);
  const [routes, setRoutes] = useState<RouteT[]>([]);
  const [stopsMap, setStopsMap] = useState<Record<string, Stop>>({});
  const [sched, setSched] = useState<Schedule[]>([]);

  useEffect(()=>{
    axiosClient.get(`/lines/${id}`).then(r => setLine(r.data));
    axiosClient.get(`/routes?lineId=${id}`).then(async r => {
      setRoutes(r.data || []);
      const allStops = await axiosClient.get('/stops');
      const map: Record<string, Stop> = {};
      (allStops.data || []).forEach((s:Stop)=> map[s.id]=s);
      setStopsMap(map);
    });
    axiosClient.get(`/schedules/line/${id}`).then(r => setSched(r.data || []));
  },[id]);

  return (
    <IonPage>
      <AppHeader title={line ? `${line.code} · ${line.name}` : 'Detalle de línea'} backTo="/tabs/lines" />
      <IonContent className="ion-padding c7-bg">
        {!line && <div className="muted">Cargando…</div>}

        {line && (
          <div className="c7-card">
            <h2 className="mb-1">Recorridos</h2>
            {routes.map(rt => (
              <div key={rt.id} className="c7-card mb-1">
                <h3>{rt.direction.toUpperCase()}</h3>
                <ol className="c7-ordered">
                  {rt.stopIds.map(sid => (
                    <li key={sid}>
                      {stopsMap[sid]?.name || sid}
                      {stopsMap[sid]?.neighborhood && <small> · {stopsMap[sid].neighborhood}</small>}
                    </li>
                  ))}
                </ol>
                {rt.notes && <p className="muted">{rt.notes}</p>}
              </div>
            ))}

            <h2 className="mt-2">Horarios</h2>
            <ul className="c7-list-plain">
              {sched.map(s => (
                <li key={s.id}>
                  <b>{s.weekday}</b> {s.firstTime} – {s.lastTime} · cada {s.frequencyMin} min
                </li>
              ))}
            </ul>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
