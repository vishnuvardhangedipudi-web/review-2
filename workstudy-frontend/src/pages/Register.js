import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "student"
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered Successfully");
      navigate("/");
    } catch {
      alert("Error registering");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <input placeholder="Name"
          onChange={e => setForm({...form, name:e.target.value})} />

        <input placeholder="Email"
          onChange={e => setForm({...form, email:e.target.value})} />

        <input type="password" placeholder="Password"
          onChange={e => setForm({...form, password:e.target.value})} />

        <select onChange={e => setForm({...form, role:e.target.value})}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={handleRegister}>Register</button>

        <p className="link" onClick={() => navigate("/")}>
          Already have account?
        </p>
      </div>
    </div>
  );
}

export default Register;