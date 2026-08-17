import { useEffect, useState } from "react";
import {
  getQuestions,
  getSavedAnswers,
  saveAnswers,
} from "../services/assessmentService";

export default function useAssessment() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState(getSavedAnswers());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getQuestions();
      setQuestions(data);
      setLoading(false);
    }

    load();
  }, []);

  function updateAnswer(questionId, value) {
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
    saveAnswers(updated);
  }

  return { questions, answers, loading, updateAnswer };
}
