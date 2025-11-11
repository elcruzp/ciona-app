import React, { useEffect, useState } from 'react';
import { IonPage, IonContent, IonInput, IonItem, IonLabel, IonButton, IonText } from '@ionic/react';
import { useHistory } from 'react-router';
import { axiosClient } from '../services/axios.service';
import AppHeader from '../components/AppHeader';

export default function Login() {
  const [username, setU] = useState('');
  const [password, setP] = useState('');
  const [error, setError] = useState<string | null>(null);
  const history = useHistory();

  useEffect(() => {
    if (localStorage.getItem('token')) {
      history.push('/tabs/lines');
    }
  }, [history]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const { data } = await axiosClient.post('/empresa/inicio', { username, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      localStorage.setItem('username', data.username);
      if (data.role === 'admin') history.push('/admin');
      else history.push('/tabs/lines');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error de autenticación');
    }
  };

  return (
    <IonPage>
      <AppHeader title="CIONA" />
      <IonContent className="ion-padding c7-bg">
        <form className="c7-card c7-login" onSubmit={onSubmit}>
          <h2>Iniciar sesión</h2>
          <IonItem fill="outline">
            <IonLabel position="floating">Usuario</IonLabel>
            <IonInput value={username} onIonChange={(e:any)=>setU(e.detail.value)} />
          </IonItem>
          <IonItem fill="outline" className="mt-2">
            <IonLabel position="floating">Contraseña</IonLabel>
            <IonInput type="password" value={password} onIonChange={(e:any)=>setP(e.detail.value)} />
          </IonItem>
          {error && <IonText color="danger" className="mt-1">{error}</IonText>}
          <IonButton expand="block" className="mt-3" type="submit">Entrar</IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
}
