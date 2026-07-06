import { useState } from "react";
import { UserContext } from "./userContextValue";

const readStoredAuth = () => {
  try {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      return {
        user: JSON.parse(storedUser),
        token: storedToken,
      };
    }
  } catch {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  return {
    user: null,
    token: null,
  };
};

const UserProvider = ({ children }) => {
  const [auth, setAuth] = useState(readStoredAuth);

  const login = (userData, tokenValue) => {
    setAuth({ user: userData, token: tokenValue });
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", tokenValue);
  };

  const logout = () => {
    setAuth({ user: null, token: null });
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const updateUser = (userData) => {
    setAuth((currentAuth) => ({ ...currentAuth, user: userData }));
    localStorage.setItem("user", JSON.stringify(userData));
  };

  return (
    <UserContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        loading: false,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
