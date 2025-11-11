import React from 'react';
import { Route, Redirect, RouteProps } from 'react-router-dom';

const getAuth = () => {
  const t = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  return { isAuth: !!t, role };
};

export const PrivateRoute: React.FC<RouteProps> = ({ component: Component, ...rest }: any) => (
  <Route {...rest} render={(props) => {
    const { isAuth } = getAuth();
    return isAuth ? <Component {...props} /> : <Redirect to="/enter" />;
  }} />
);

export const RoleRoute: React.FC<RouteProps & { role: 'admin' | 'client' }> = ({ component: Component, role, ...rest }: any) => (
  <Route {...rest} render={(props) => {
    const { isAuth, role: r } = getAuth();
    if (!isAuth) return <Redirect to="/enter" />;
    if (r !== role) return <Redirect to="/tabs/lines" />;
    return <Component {...props} />;
  }} />
);
