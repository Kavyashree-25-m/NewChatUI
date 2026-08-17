import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import { inviteMember } from "../services/invitationService";

export default function InviteMembers() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function submit(event) {
    event.preventDefault();
    await inviteMember({ name, email });
    navigate("/profile");
  }

  return (
    <main className="page center-page">
      <section className="auth-card card">
        <span className="eyebrow">Collaboration</span>
        <h1>Invite a member</h1>

        <form onSubmit={submit} className="form-stack">
          <div className="form-group">
            <label>Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <Button type="submit" fullWidth>
            Send invitation
          </Button>
        </form>
      </section>
    </main>
  );
}
