import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function AssessmentIntro() {
  const navigate = useNavigate();

  return (
    <main className="page">
      <section className="intro-card card container-narrow">
        <span className="eyebrow">DPDP Assessment</span>
        <h1>Before you begin</h1>
        <p>
          This guided assessment reviews key areas of data protection readiness,
          governance, consent, retention, and supporting evidence.
        </p>

        <div className="intro-list">
          <div><strong>Estimated duration</strong><span>10–15 minutes</span></div>
          <div><strong>Auto-save</strong><span>Your answers are stored locally.</span></div>
          <div><strong>Evidence</strong><span>Upload supporting documents where relevant.</span></div>
          <div><strong>Collaboration</strong><span>Invite other team members.</span></div>
        </div>

        <Button onClick={() => navigate("/assessment")}>
          Start assessment
        </Button>
      </section>
    </main>
  );
}
