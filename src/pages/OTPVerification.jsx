import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import { verifyOTP } from "../services/authService";

export default function OTPVerification() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");

    try {
      await verifyOTP(otp);
      navigate("/assessment-intro");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page center-page">
      <section className="auth-card card">
        <span className="eyebrow">OTP verification</span>
        <h1>Verify your account</h1>
        <p>Prototype OTP: 123456</p>

        <form onSubmit={submit} className="form-stack">
          <Input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            placeholder="123456"
          />
          {error ? <p className="error-text">{error}</p> : null}
          <Button type="submit" fullWidth>
            Verify
          </Button>
        </form>
      </section>
    </main>
  );
}
