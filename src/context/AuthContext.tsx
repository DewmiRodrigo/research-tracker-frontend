import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import API from "../api";

interface AuthContextType {
  user: any;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      API.get("/users")
        .then((res) => {
          const currentUser = res.data.find(
            (u: any) => u.username === localStorage.getItem("username")
          );
          setUser(currentUser);
        })
        .catch(() => {});
    }
  }, [token]);

  const login = async (username: string, password: string) => {
    const res = await API.post("/auth/login", { username, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("username", username);
    setToken(res.data.token);
  };

  const register = async (data: any) => {
    await API.post("/auth/signup", data);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext)!;
