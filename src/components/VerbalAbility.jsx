import React, { useState } from "react";

const verbalQuestions = [
  {
    question: "Choose the synonym of 'Abundant':",
    options: ["Scarce", "Plentiful", "Rare", "Meager"],
    answer: "Plentiful"
  },
  {
    question: "Choose the antonym of 'Benevolent':",
    options: ["Kind", "Generous", "Malevolent", "Charitable"],
    answer: "Malevolent"
  },
  {
    question: "Fill in the blank: She is _____ honest person.",
    options: ["a", "an", "the", "no article"],
    answer: "an"
  },
  {
    question: "Identify the correct sentence:",
    options: [
      "He don't know nothing.",
      "He doesn't know anything.",
      "He don't know anything.",
      "He doesn't knows anything."
    ],
    answer: "He doesn't know anything."
  },
  {
    question: "The meaning of the idiom 'Break the ice' is:",
    options: [
      "To break something",
      "To start a conversation in a social setting",
      "To freeze water",
      "To stop talking"
    ],
    answer: "To start a conversation in a social setting"
  }
];

const VerbalAbility = () => {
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
      <h2>Verbal Ability Questions</h2>

      {verbalQuestions.map((q, idx) => (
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

export default VerbalAbility;
