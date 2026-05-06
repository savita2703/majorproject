import React, { useState } from "react";

const nonverbalQuestions = [
  {
    question: "Which figure comes next in the pattern? Square, Circle, Triangle, Square, Circle, ?",
    options: ["Square", "Circle", "Triangle", "Rectangle"],
    answer: "Triangle"
  },
  {
    question: "Find the mirror image of 'AMBULANCE' when reflected horizontally:",
    options: ["ECNALUBMA", "AMBULANCE (reversed)", "ECNALUBMA", "Cannot be determined"],
    answer: "ECNALUBMA"
  },
  {
    question: "How many triangles are in a figure made of a square with both diagonals drawn?",
    options: ["2", "4", "6", "8"],
    answer: "4"
  },
  {
    question: "If a cube is painted red on all faces and then cut into 27 equal smaller cubes, how many small cubes have exactly 2 faces painted?",
    options: ["8", "12", "6", "1"],
    answer: "12"
  },
  {
    question: "Complete the pattern: 1, 1, 2, 3, 5, 8, ?",
    options: ["10", "11", "13", "15"],
    answer: "13"
  }
];

const NonverbalReasoning = () => {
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
      <h2>Non-verbal Reasoning Questions</h2>

      {nonverbalQuestions.map((q, idx) => (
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

export default NonverbalReasoning;
