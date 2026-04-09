import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "ex", password: "123456" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", form);

      if (res.data) {
        localStorage.setItem("user", JSON.stringify(res.data));

        if (res.data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/student");
        }
      } else {
        alert("Invalid credentials");
      }

    } catch {
      alert("Login Failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        <input
          placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={handleLogin}>Login</button>

        <p className="link" onClick={() => navigate("/register")}>
          Create Account
        </p>
      </div>
    </div>
  );
}

export default Login;