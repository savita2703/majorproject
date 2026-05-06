import React, { useState } from "react";

const arithmeticQuestions = [
  {
    question: "Solve 12 × 14 mentally.",
    options: ["120", "168", "144", "132"],
    answer: "168"
  },
  {
    question: "A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?",
    options: ["3.6", "7.2", "8.4", "10"],
    answer: "7.2"
  },
  {
    question: "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:",
    options: ["15", "16", "18", "25"],
    answer: "16"
  },
  {
    question: "A father said to his son, I was as old as you are at the present at the time of your birth. If the father's age is 38 years now, the son's age five years back was:",
    options: ["14 years", "19 years", "33 years", "38 years"],
    answer: "14 years"
  },
  
  {
    question: "A, B and C can do a piece of work in 20, 30 and 60 days respectively. In how many days can A do the work if he is assisted by B and C on every third day?",
    options: ["12 days", "15 days", "16 days", "18 days"],
    answer: "15 days"
  }
];

const Arithmetic = () => {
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
      <h2>Arithmetic Questions</h2>

      {arithmeticQuestions.map((q, idx) => (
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
                >
                  {opt} {isCorrect ? "✅" : isWrong ? "❌" : ""}
                </li>
              );
            })}
          </ul>

          <button
            className="show-answer-btn"
            onClick={() => toggleAnswer(idx)}
          >
            {showAnswers[idx] ? "Hide Answer" : "Show Answer"}
          </button>
        </div>
      ))}
    </section>
  );
};

export default Arithmetic;


