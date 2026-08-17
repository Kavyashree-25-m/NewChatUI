import FileUpload from "./FileUpload";
import Textarea from "./Textarea";

export default function QuestionCard({ question, value, onChange }) {
  function toggleMulti(optionValue) {
    const current = Array.isArray(value) ? value : [];

    if (current.includes(optionValue)) {
      onChange(current.filter((item) => item !== optionValue));
    } else {
      onChange([...current, optionValue]);
    }
  }

  return (
    <section className="question-card card">
      <span className="eyebrow">{question.section}</span>
      <h1>{question.question}</h1>

      {question.description ? (
        <p className="question-description">{question.description}</p>
      ) : null}

      {question.type === "single-select" ? (
        <div className="option-list">
          {question.options.map((option) => (
            <label
              key={option.value}
              className={`option ${
                value === option.value ? "option-selected" : ""
              }`}
            >
              <input
                type="radio"
                name={question.id}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      ) : null}

      {question.type === "multi-select" ? (
        <div className="option-list">
          {question.options.map((option) => {
            const selected =
              Array.isArray(value) && value.includes(option.value);

            return (
              <label
                key={option.value}
                className={`option ${selected ? "option-selected" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleMulti(option.value)}
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
      ) : null}

      {question.type === "textarea" ? (
        <Textarea
          value={value || ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Enter your response"
        />
      ) : null}

      {question.type === "file" ? (
        <FileUpload value={value} onChange={onChange} />
      ) : null}
    </section>
  );
}
