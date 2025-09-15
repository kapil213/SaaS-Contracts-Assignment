import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("mock_jwt"));
  const login = ({ username, password }) => {
    if (password === "test123") {
      const mockJwt = btoa(`${username}:${Date.now()}`);
      localStorage.setItem("mock_jwt", mockJwt);
      setToken(mockJwt);
      return { ok: true };
    }
    return { ok: false, message: "Invalid password" };
  };
  const logout = () => {
    localStorage.removeItem("mock_jwt");
    setToken(null);
  };
  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
