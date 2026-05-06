import React, { useState } from "react";

const logicalQuestions = [
  {
    question: "Find the next number in the series: 2, 6, 12, 20, ?",
    options: ["28", "30", "32", "25"],
    answer: "30"
  },
  {
    question: "Find the missing number: 5, 10, 20, 40, ?",
    options: ["50", "60", "80", "100"],
    answer: "80"
  },
  {
    question: "If all cats are animals and all animals are living beings, then:",
    options: [
      "All cats are living beings",
      "All living beings are cats",
      "Some living beings are not cats",
      "Both A and C"
    ],
    answer: "Both A and C"
  },
  {
    question: "Find the odd one out: 3, 9, 27, 81, 100",
    options: ["3", "27", "81", "100"],
    answer: "100"
  },
  {
    question: "If APPLE is coded as ELPPA, then ORANGE is coded as:",
    options: ["EGNARO", "ORNAGE", "EGRANO", "GNRAOE"],
    answer: "EGNARO"
  }
];

const LogicalReasoning = () => {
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
      <h2>Logical Reasoning Questions</h2>

      {logicalQuestions.map((q, idx) => (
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

export default LogicalReasoning;
