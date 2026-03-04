import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Link } from "react-router-dom";

function Register() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const register = async () => {

    try {
      await API.post("/users/register", user);
      alert("Registration successful");
      navigate("/");

    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h3 className="text-center mb-4">Create Account</h3>

        <input
          className="form-control"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <br />

        <input
          className="form-control"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br />

        <input
          className="form-control"
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <br />

        <button className="btn btn-success w-100" onClick={register}>
          Register
        </button>

        <div className="text-center mt-3">
          <span>Already have an account? </span>
          <Link to="/">Login</Link>
        </div>

      </div>

    </div>
  );
}

export default Register;