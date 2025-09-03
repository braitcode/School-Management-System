import { Outlet, Navigate } from "react-router-dom";
import { useState, createContext, useContext, useEffect, ReactNode } from "react";
import axios from "axios";

// Define types for User and Auth State
interface User {
  id: string;
  fullname: string;
  email: string;
  role: number;
}

interface AuthState {
  user: User | null;
}

interface AuthContextType {
  auth: AuthState;
  setAuth: React.Dispatch<React.SetStateAction<AuthState>>;
  login: (identifier: string, password: string) => Promise<boolean | User>;
  signup: (formData: Record<string, any>) => Promise<any>;
  logout: () => void;
  PrivateRoutes: () => JSX.Element;
  AdminRoutes: () => JSX.Element;
}

interface AuthProviderProps {
  children: ReactNode;
}

// Create AuthContext with default values
const AuthContext = createContext<AuthContextType | null>(null);

// Provider function
const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
  });

  // Set API Base URL
  axios.defaults.baseURL = import.meta.env.VITE_REACT_APP_API_URL;

  // Set API Token globally
  const API_TOKEN = import.meta.env.VITE_REACT_APP_API_TOKEN;
  axios.defaults.headers.common["X-Api-Token"] = API_TOKEN;

  // Retrieve user from local storage on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth");
    if (storedAuth) {
      const parsedData: User = JSON.parse(storedAuth);
      setAuth({ user: parsedData });
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean | User> => {
    try {
      const { data } = await axios.post("/auth/login", { email, password });

      if (!data?.error) {
        localStorage.setItem("auth", JSON.stringify(data.user));
        setAuth({ user: data.user });
        return data.user;
      }
      return false;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || "Login failed");
    }
  };

  const signup = async (formData: Record<string, any>): Promise<any> => {
    try {
      const { data } = await axios.post("/auth/register", formData, {
        headers: { "Content-Type": "application/json" },
      });

      if (data.success) {
        localStorage.setItem("auth", JSON.stringify(data.user));
        setAuth({ user: data.user });
      }
      return data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || "Signup failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setAuth({ user: null });
  };

  const PrivateRoutes = () => {
    return auth.user ? <Outlet /> : <Navigate to="/" />;
  };

  const AdminRoutes = () => {
    return auth.user?.role === 1 ? <Outlet /> : <Navigate to="/" />;
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, login, signup, logout, PrivateRoutes, AdminRoutes }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use Auth Context
const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { useAuth, AuthProvider };