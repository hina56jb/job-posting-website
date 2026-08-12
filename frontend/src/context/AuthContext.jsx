import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, getToken, setToken } from "../lib/api.js";
import { fullName, initials } from "../data/user.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) return;
    api("/api/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => {
        setToken("");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => {
    const profile = user;
    return {
      user,
      profile,
      loading,
      isLoggedIn: Boolean(user),
      fullName: fullName(user || {}),
      initials: initials(user || {}),
      async login(payload) {
        const data = await api("/api/auth/login", {
          method: "POST",
          body: JSON.stringify({ email: payload.email, password: payload.password }),
        });
        setToken(data.token);
        setUser(data.user);
        return data.user;
      },
      async register(payload) {
        const data = await api("/api/auth/register", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setToken(data.token);
        setUser(data.user);
        return data.user;
      },
      async updateUser(updates) {
        const data = await api("/api/users/profile", {
          method: "PUT",
          body: JSON.stringify(updates),
        });
        setUser(data.user);
        return data.user;
      },
      async refresh() {
        const data = await api("/api/auth/me");
        setUser(data.user);
        return data.user;
      },
      logout() {
        setToken("");
        setUser(null);
      },
    };
  }, [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
