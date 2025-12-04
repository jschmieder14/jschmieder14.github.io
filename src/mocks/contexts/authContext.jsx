import React, { createContext } from 'react';

const AuthContext = createContext({
  user: null,
  token: null
});

export const AuthContextProvider = ({ children, value }) => (
  <AuthContext.Provider value={value || { user: null, token: null }}>
    {children}
  </AuthContext.Provider>
);

export default AuthContext;
