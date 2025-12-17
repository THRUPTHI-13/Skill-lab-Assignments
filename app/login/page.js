"use client";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "Arial, sans-serif" }}>
      <div style={{ border: "1px solid #ccc", padding: "30px", borderRadius: "8px", width: "300px", boxShadow: "0 0 10px #aaa" }}>
        <h1 style={{ textAlign: "center" }}>Login</h1>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "8px" }} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "8px" }} />
          <button type="submit" style={{ padding: "8px", background: "#4caf50", color: "#fff", border: "none", cursor: "pointer" }}>Login</button>
        </form>
        <p style={{ textAlign: "center", marginTop: "10px" }}>Dont have an account? <a href="/signup">Sign Up</a></p>
      </div>
    </div>
  );
}
