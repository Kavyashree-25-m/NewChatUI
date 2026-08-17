import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {
  return (
    <main className="page welcome-page">
      <section className="container hero">
        <span className="eyebrow">DPDP Compliance Assessment</span>
        <h1>Understand your organization’s data protection readiness.</h1>
        <p>
          Complete a guided assessment to review how your organization
          collects, processes, protects, and governs digital personal data.
        </p>

        <div className="hero-actions">
          <Link to="/register">
            <Button>Start assessment</Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary">Login</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
