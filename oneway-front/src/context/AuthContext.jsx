import { createContext, useMemo, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 초기에는 null(비로그인)로 시작. 나중에 서버/토큰 붙이면 확장
  const [auth, setAuth] = useState(null);

  const login = (user) => setAuth(user); // user: { userId, userName, role ... }
  const logout = () => setAuth(null);

  const value = useMemo(() => ({ auth, setAuth, login, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
