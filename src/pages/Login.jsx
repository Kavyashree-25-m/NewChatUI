import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import { login } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("pavan@example.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/assessment-intro");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page center-page">
      <section className="auth-card card">
        <span className="eyebrow">Welcome back</span>
        <h1>Continue your assessment</h1>
        <p>Login using the demo credentials below.</p>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label>Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error ? <p className="error-text">{error}</p> : null}

          <Button type="submit" fullWidth>
            Login
          </Button>
        </form>

        <div className="demo-box">
          <strong>Demo login</strong>
          <span>pavan@example.com</span>
          <span>123456</span>
        </div>

        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}
