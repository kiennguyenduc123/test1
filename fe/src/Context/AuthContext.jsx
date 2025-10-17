import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [userProgress, setUserProgress] = useState(null);
  const navigate = useNavigate();

 useEffect(() => {
  try {
    const saveUser = localStorage.getItem("userData");
    const saveToken = localStorage.getItem("authToken");
    const saveRefreshToken = localStorage.getItem("authRefreshToken");
    const savedProgress = localStorage.getItem("userProgress");

    if (saveUser && saveUser !== "undefined" && saveUser !== "null") {
      setUser(JSON.parse(saveUser));
    }

    if (saveToken && saveToken !== "undefined") {
      setToken(saveToken);
    }

    if (saveRefreshToken && saveRefreshToken !== "undefined") {
      setRefreshToken(saveRefreshToken);
    }

    if (savedProgress && savedProgress !== "undefined" && savedProgress !== "null") {
        setUserProgress(JSON.parse(savedProgress)); // ✅ thêm
      }
  } catch (err) {
    console.error("Error parsing saved user:", err);
    localStorage.removeItem("userData");
  }
}, []);

 const login = (userData, authToken, authRefreshToken, userProgressData) => {
    setUser(userData);
    setToken(authToken);
    setRefreshToken(authRefreshToken);
    setUserProgress(userProgressData); // ✅ thêm

    localStorage.setItem("userData", JSON.stringify(userData));
    localStorage.setItem("authToken", authToken);
    localStorage.setItem("authRefreshToken", authRefreshToken);
    localStorage.setItem("userProgress", JSON.stringify(userProgressData)); // ✅ thêm

    navigate("/app/learn");
  };


  const logout = () => {
    setUser(null);
    setToken(null);
    setRefreshToken(null);
    setUserProgress(null); // ✅ thêm
    localStorage.removeItem("userData");
    localStorage.removeItem("authToken");
    localStorage.removeItem("authRefreshToken");
    localStorage.removeItem("userProgress"); // ✅ thêm
    navigate("/auth/login");
  };

  const value = {
    login,
    logout,
    user,
    token,
    refreshToken,
    userProgress,           
    setUserProgress,  
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
