import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import Textarea from "../components/Textarea";
import { register } from "../services/authService";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    company: "",
    email: "",
    department: "",
    designation: "",
    website: "",
    country: "India",
    overview: "",
  });

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    await register(form);
    navigate("/verify-otp");
  }

  return (
    <main className="page">
      <section className="form-card card container-narrow">
        <span className="eyebrow">Registration</span>
        <h1>Create your assessment profile</h1>

        <form onSubmit={submit} className="form-stack">
          <div className="form-grid">
            {[
              ["name", "Full name"],
              ["mobile", "Mobile number"],
              ["company", "Organization name"],
              ["email", "Official email"],
              ["department", "Department"],
              ["designation", "Designation"],
              ["website", "Website"],
            ].map(([field, label]) => (
              <div className="form-group" key={field}>
                <label>{label}</label>
                <Input
                  type={field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={(e) => update(field, e.target.value)}
                  required={field !== "website"}
                />
              </div>
            ))}

            <div className="form-group">
              <label>Country of operation</label>
              <Select
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
              >
                <option>India</option>
                <option>Singapore</option>
                <option>United Kingdom</option>
                <option>United States</option>
              </Select>
            </div>
          </div>

          <div className="form-group">
            <label>Organization overview</label>
            <Textarea
              value={form.overview}
              onChange={(e) => update("overview", e.target.value)}
            />
          </div>

          <Button type="submit">Continue</Button>
        </form>
      </section>
    </main>
  );
}
