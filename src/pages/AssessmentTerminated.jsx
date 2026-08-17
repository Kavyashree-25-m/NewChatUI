import { Link } from "react-router-dom";
import Button from "../components/Button";
import { getTerminationReason } from "../services/assessmentService";

export default function AssessmentTerminated() {
  return (
    <main className="page center-page">
      <section className="result-card card">
        <div className="result-icon warning">!</div>
        <span className="eyebrow">Assessment status</span>
        <h1>Assessment ended</h1>
        <p>{getTerminationReason()}</p>

        <Link to="/">
          <Button>Return home</Button>
        </Link>
      </section>
    </main>
  );
}
