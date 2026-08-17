import { questions } from "../data/questions";
import { STORAGE_KEYS } from "../utils/constants";

export async function getQuestions() {
  return questions;
}

export function getSavedAnswers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ANSWERS) || "{}");
}

export function saveAnswers(answers) {
  localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(answers));
}

export function terminateAssessment(reason) {
  localStorage.setItem(STORAGE_KEYS.TERMINATION_REASON, reason);
}

export function getTerminationReason() {
  return (
    localStorage.getItem(STORAGE_KEYS.TERMINATION_REASON) ||
    "The assessment was terminated based on your responses."
  );
}
