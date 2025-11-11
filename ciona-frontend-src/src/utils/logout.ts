export const logout = (history: any) => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
  history.push('/enter');
};
