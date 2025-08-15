import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // TODO: signup
  async function signup(username) {
    try {
      const res = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();
      setToken(data.token);
      setLocation("TABLET");
    } catch (error) {
      console.error("Signup error:", error);
    }
  }

  // TODO: authenticate
  async function authenticate() {
    if (!token) throw new Error("No token to authenticate");
    try {
      const res = await fetch(`${API}/authenticate`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Authentication failed");
      setLocation("TUNNEL");
    } catch (error) {
      console.error("Authentication error:", error);
    }
  }

  const value = { token, location, signup, authenticate, setLocation };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
