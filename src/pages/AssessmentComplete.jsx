import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function AssessmentComplete() {
  return (
    <main className="page center-page">
      <section className="result-card card">
        <div className="result-icon success">✓</div>
        <span className="eyebrow">Submission received</span>
        <h1>Thank you</h1>
        <p>Your assessment responses have been recorded successfully.</p>

        <div className="result-actions">
          <Link to="/profile">
            <Button>View profile</Button>
          </Link>
          <Link to="/">
            <Button variant="secondary">Return home</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
