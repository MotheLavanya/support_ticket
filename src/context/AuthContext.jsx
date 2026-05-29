import React, { createContext, useState, useEffect } from 'react';

// Create the Auth context
const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {}
});

// Mock users for demonstration (could be expanded later)
const mockUsers = {
  superadmin: { id: 1, name: 'Super Admin', role: 'superadmin' },
  admin: { id: 2, name: 'Admin Manager', role: 'admin' },
  agent: { id: 3, name: 'Support Agent', role: 'agent' },
  customer: { id: 4, name: 'John Doe', role: 'customer' }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load persisted user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('authUser');
    if (stored) {
      setUser(JSON.parse(stored));
    } else {
      // Default to a mock customer for demo purposes
      const defaultUser = mockUsers.customer;
      setUser(defaultUser);
      localStorage.setItem('authUser', JSON.stringify(defaultUser));
    }
  }, []);

  const login = (role) => {
    const selected = mockUsers[role] || mockUsers.customer;
    setUser(selected);
    localStorage.setItem('authUser', JSON.stringify(selected));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
