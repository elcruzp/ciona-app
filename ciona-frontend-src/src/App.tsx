import React from 'react';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';

import Login from './pages/Login';
import HomeTabs from './pages/HomeTabs';
import LineDetail from './pages/lines/LineDetail';
import AdminPanel from './pages/admin/AdminPanel';
import { RoleRoute } from './components/RouteGuards';

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route path="/enter" component={Login} exact />
          <Route path="/tabs" component={HomeTabs} />
          <Route path="/lines/:id" component={LineDetail} exact />
          <RoleRoute path="/admin" component={AdminPanel} role="admin" exact />
          <Route exact path="/">
            <Redirect to="/enter" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
