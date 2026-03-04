import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await API.post(
        `/users/login?email=${email}&password=${password}`
      );

      localStorage.setItem("user", JSON.stringify(res.data));
      navigate("/dashboard");

    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h3 className="text-center mb-4">Digital Bank Login</h3>

        <input
          className="form-control"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        <input
          className="form-control"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />

        <button className="btn btn-primary w-100" onClick={login}>
          Login
        </button>
        <div className="text-center mt-3">
          <span>New user? </span>
          <Link to="/register">Register</Link>
        </div>

      </div>

    </div>
  );
}

export default Login;