export const getUserRole = () => {
  return localStorage.getItem('userRole');
};

export const isAdmin = () => {
  return getUserRole() === 'Admin';
};

export const isOperator = () => {
  return getUserRole() === 'Operator';
};

export const logout = () => {
  localStorage.removeItem('userRole');
};
