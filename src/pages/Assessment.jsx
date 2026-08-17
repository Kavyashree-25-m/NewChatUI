import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import useAssessment from "../hooks/useAssessment";
import { terminateAssessment } from "../services/assessmentService";

export default function Assessment() {
  const navigate = useNavigate();
  const { questions, answers, loading, updateAnswer } = useAssessment();
  const [index, setIndex] = useState(0);

  if (loading) {
    return <main className="page"><div className="container">Loading...</div></main>;
  }

  const question = questions[index];
  const answer = answers[question.id];

  function next() {
    const empty =
      answer === undefined ||
      answer === "" ||
      (Array.isArray(answer) && answer.length === 0);

    if (question.required && empty) {
      alert("Please answer this question before continuing.");
      return;
    }

    if (
      question.terminationRule &&
      answer === question.terminationRule.value
    ) {
      terminateAssessment(question.terminationRule.reason);
      navigate("/assessment-terminated");
      return;
    }

    if (index === questions.length - 1) {
      navigate("/assessment-complete");
      return;
    }

    setIndex((current) => current + 1);
  }

  return (
    <main className="page">
      <div className="assessment-shell">
        <ProgressBar current={index + 1} total={questions.length} />

        <QuestionCard
          question={question}
          value={answer}
          onChange={(value) => updateAnswer(question.id, value)}
        />

        <div className="assessment-actions">
          <Button
            variant="secondary"
            disabled={index === 0}
            onClick={() => setIndex((current) => Math.max(0, current - 1))}
          >
            Previous
          </Button>

          <Button onClick={next}>
            {index === questions.length - 1 ? "Submit" : "Save & continue"}
          </Button>
        </div>
      </div>
    </main>
  );
}
