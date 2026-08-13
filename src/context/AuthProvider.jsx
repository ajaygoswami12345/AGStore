import {
  useEffect,
  useState,
} from "react";

import AuthContext from "./AuthContext";

import {
  loginUser,
  registerUser,
  logoutUser,
  getCurrentUser,
} from "../api/authApi";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ======================================
  // CHECK CURRENT USER
  // ======================================

  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await getCurrentUser();

        setUser(currentUser);
      } catch (error) {
        console.error("Auth check error:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  // ======================================
  // LOGIN
  // ======================================

  const login = async (username, password) => {
    const loggedInUser = await loginUser(
      username,
      password
    );

    localStorage.setItem(
      "authUser",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return loggedInUser;
  };

  // ======================================
  // REGISTER
  // ======================================

  const register = async (userData) => {
    const newUser = await registerUser(userData);

    // Registration successful,
    // but user is NOT logged in yet.
    return newUser;
  };

  // ======================================
  // LOGOUT
  // ======================================

  const logout = async () => {
    await logoutUser();

    setUser(null);
  };

  // ======================================
  // VALUE
  // ======================================

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),

    login,
    register,
    logout,
  };

  // ======================================
  // PROVIDER
  // ======================================

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;