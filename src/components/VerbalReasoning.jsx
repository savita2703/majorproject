import React, { useState } from "react";

const verbalReasoningQuestions = [
  {
    question: "Statement: All dogs are animals. All animals are living beings. Conclusion: All dogs are living beings.",
    options: ["True", "False", "Cannot be determined", "Partially true"],
    answer: "True"
  },
  {
    question: "Statement: Some books are pens. All pens are pencils. Conclusion: Some books are pencils.",
    options: ["True", "False", "Cannot be determined", "Partially true"],
    answer: "True"
  },
  {
    question: "Arrange in logical order: 1. Seed  2. Plant  3. Fruit  4. Flower  5. Tree",
    options: ["1, 2, 5, 4, 3", "1, 2, 4, 5, 3", "1, 5, 2, 4, 3", "1, 2, 3, 4, 5"],
    answer: "1, 2, 5, 4, 3"
  },
  {
    question: "If 'MACHINE' is coded as 'NAHBGMD', what is the code for 'FRIEND'?",
    options: ["ESGDMC", "GSHFOE", "EQHDMC", "GSHEOE"],
    answer: "GSHFOE"
  },
  {
    question: "Pointing to a man, a woman said, 'His mother is the only daughter of my mother.' How is the woman related to the man?",
    options: ["Mother", "Sister", "Aunt", "Grandmother"],
    answer: "Mother"
  }
];

const VerbalReasoning = () => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const handleOptionClick = (qIndex, option) => {
    setSelectedOptions({ ...selectedOptions, [qIndex]: option });
  };

  const toggleAnswer = (qIndex) => {
    setShowAnswers({ ...showAnswers, [qIndex]: !showAnswers[qIndex] });
  };

  return (
    <section className="arithmetic-section">
      <h2>Verbal Reasoning Questions</h2>

      {verbalReasoningQuestions.map((q, idx) => (
        <div className="question-card" key={idx}>
          <h3>{`Q${idx + 1}: ${q.question}`}</h3>

          <ul className="options-list">
            {q.options.map((opt, i) => {
              const isSelected = selectedOptions[idx] === opt;
              const isCorrect = showAnswers[idx] && opt === q.answer;
              const isWrong = showAnswers[idx] && isSelected && opt !== q.answer;

              return (
                <li
                  key={i}
                  onClick={() => handleOptionClick(idx, opt)}
                  className={isCorrect ? "correct-option" : isWrong ? "wrong-option" : ""}
                  style={{
                    backgroundColor: isSelected && !showAnswers[idx] ? "#b2dfdb" : undefined
                  }}
                >
                  {opt} {isCorrect ? "✅" : isWrong ? "❌" : ""}
                </li>
              );
            })}
          </ul>

          <button className="show-answer-btn" onClick={() => toggleAnswer(idx)}>
            {showAnswers[idx] ? "Hide Answer" : "Show Answer"}
          </button>
        </div>
      ))}
    </section>
  );
};

export default VerbalReasoning;
