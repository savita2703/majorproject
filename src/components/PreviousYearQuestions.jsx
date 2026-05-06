import React, { useState } from "react";

const companyWiseQuestions = [
  {
    company: "TCS",
    questions: [
      {
        question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
        options: ["120 m", "150 m", "180 m", "200 m"],
        answer: "150 m"
      },
      {
        question: "What is the output of printf(\"%d\", 10 + 20); in C?",
        options: ["10", "20", "30", "Error"],
        answer: "30"
      },
      {
        question: "Which layer of the OSI model is responsible for routing?",
        options: ["Data Link", "Transport", "Network", "Session"],
        answer: "Network"
      }
    ]
  },
  {
    company: "Infosys",
    questions: [
      {
        question: "If the sum of two numbers is 20 and their product is 96, find the numbers.",
        options: ["8 and 12", "10 and 10", "6 and 14", "4 and 16"],
        answer: "8 and 12"
      },
      {
        question: "Which of the following is used for memory management in Java?",
        options: ["Pointers", "Garbage Collector", "Destructor", "Manual allocation"],
        answer: "Garbage Collector"
      },
      {
        question: "What does DBMS stand for?",
        options: ["Data Base Management System", "Data Basic Management Service", "Digital Base Management System", "Data Byte Management System"],
        answer: "Data Base Management System"
      }
    ]
  },
  {
    company: "Wipro",
    questions: [
      {
        question: "A is twice as old as B. 5 years ago, A was three times as old as B. Find B's present age.",
        options: ["5", "10", "15", "20"],
        answer: "10"
      },
      {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>"
      },
      {
        question: "What is the primary key in a database?",
        options: ["A key that allows duplicates", "A unique identifier for each record", "A foreign key reference", "An index key"],
        answer: "A unique identifier for each record"
      }
    ]
  },
  {
    company: "Google",
    questions: [
      {
        question: "What is the time complexity of searching in a balanced BST?",
        options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
        answer: "O(log n)"
      },
      {
        question: "Which algorithm is used to find the shortest path in a weighted graph?",
        options: ["DFS", "BFS", "Dijkstra's", "Kruskal's"],
        answer: "Dijkstra's"
      },
      {
        question: "What is the purpose of a hash table?",
        options: ["Sorting data", "Searching data efficiently", "Storing data sequentially", "Compressing data"],
        answer: "Searching data efficiently"
      }
    ]
  }
];

const PreviousYearQuestions = () => {
  const [activeCompany, setActiveCompany] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [showAnswers, setShowAnswers] = useState({});

  const handleOptionClick = (key, option) => {
    setSelectedOptions({ ...selectedOptions, [key]: option });
  };

  const toggleAnswer = (key) => {
    setShowAnswers({ ...showAnswers, [key]: !showAnswers[key] });
  };

  return (
    <section className="arithmetic-section">
      <h2>Previous Year Placement Questions</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        flexWrap: "wrap",
        marginBottom: "30px"
      }}>
        {companyWiseQuestions.map((comp, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveCompany(activeCompany === idx ? null : idx);
              setSelectedOptions({});
              setShowAnswers({});
            }}
            style={{
              padding: "12px 24px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: activeCompany === idx ? "#00796b" : "#e0f2f1",
              color: activeCompany === idx ? "#fff" : "#00796b",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.3s ease"
            }}
          >
            {comp.company}
          </button>
        ))}
      </div>

      {activeCompany !== null && (
        <div>
          <h3 style={{ textAlign: "center", color: "#00796b", marginBottom: "20px" }}>
            {companyWiseQuestions[activeCompany].company} - Previous Year Questions
          </h3>
          {companyWiseQuestions[activeCompany].questions.map((q, qIdx) => {
            const key = `${activeCompany}-${qIdx}`;
            return (
              <div className="question-card" key={qIdx}>
                <h3>{`Q${qIdx + 1}: ${q.question}`}</h3>

                <ul className="options-list">
                  {q.options.map((opt, i) => {
                    const isSelected = selectedOptions[key] === opt;
                    const isCorrect = showAnswers[key] && opt === q.answer;
                    const isWrong = showAnswers[key] && isSelected && opt !== q.answer;

                    return (
                      <li
                        key={i}
                        onClick={() => handleOptionClick(key, opt)}
                        className={isCorrect ? "correct-option" : isWrong ? "wrong-option" : ""}
                        style={{
                          backgroundColor: isSelected && !showAnswers[key] ? "#b2dfdb" : undefined
                        }}
                      >
                        {opt} {isCorrect ? "✅" : isWrong ? "❌" : ""}
                      </li>
                    );
                  })}
                </ul>

                <button className="show-answer-btn" onClick={() => toggleAnswer(key)}>
                  {showAnswers[key] ? "Hide Answer" : "Show Answer"}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeCompany === null && (
        <p style={{ textAlign: "center", color: "#666", fontSize: "1.1rem" }}>
          Select a company above to view their previous year placement questions.
        </p>
      )}
    </section>
  );
};

export default PreviousYearQuestions;
