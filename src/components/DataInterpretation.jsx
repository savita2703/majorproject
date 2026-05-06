import React, { useState } from "react";

const diQuestions = [
  {
    question: "A company's revenue was 50 lakhs in 2020 and 65 lakhs in 2021. What is the percentage increase?",
    options: ["20%", "25%", "30%", "35%"],
    answer: "30%"
  },
  {
    question: "If a pie chart shows 25% for Category A out of a total of 800, how many items are in Category A?",
    options: ["150", "200", "250", "300"],
    answer: "200"
  },
  {
    question: "A bar graph shows sales of 120, 150, 180, 200, and 250 units over 5 months. What is the average monthly sale?",
    options: ["160", "170", "180", "190"],
    answer: "180"
  },
  {
    question: "If the ratio of boys to girls in a class is 3:2 and total students are 50, how many girls are there?",
    options: ["15", "20", "25", "30"],
    answer: "20"
  },
  {
    question: "A table shows profits of 10%, 15%, 20%, 25%, 30% over 5 years. What is the average profit percentage?",
    options: ["18%", "19%", "20%", "21%"],
    answer: "20%"
  }
];

const DataInterpretation = () => {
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
      <h2>Data Interpretation Questions</h2>

      {diQuestions.map((q, idx) => (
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

export default DataInterpretation;
