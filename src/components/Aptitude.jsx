// import React, { useState } from "react";

// const aptitudeData = [
//   {
//     topic: "Arithmetic",
//     questions: [
//       "Solve 12 × 14 mentally.",
//       "Time and Work questions.",
//       "Profit and Loss problems."
//     ]
//   },
//   {
//     topic: "Data Interpretation",
//     questions: [
//       "Solve 12 × 14 mentally.",
//       "Time and Work questions.",
//       "Profit and Loss problems."
//     ]
//   },
//   {
//     topic: "Verbal ability",
//     questions: [
//       "Probability of getting head in 3 coin tosses.",
//       "Probability of drawing a red ball from a bag containing 3 red and 2 blue balls."
//     ]
//   },
//   {
//     topic: "Logical Reasoning",
//     questions: [
//       "Find the next number: 2, 6, 12, 20, ?",
//       "Find the missing number: 5, 10, 20, 40, ?"
//     ]
//   },
//   {
//     topic: "Verbal Reasoning",
//     questions: [
//       "If all cats are animals and all animals are mortal, are all cats mortal?",
//       "Find the odd one out: 3, 9, 27, 81, 100"
//     ]
//   },
//   {
//     topic: "Nonverbal Reasoning",
//     questions: [
//       "Find the next number: 2, 6, 12, 20, ?",
//       "Find the missing number: 5, 10, 20, 40, ?"
//     ]
//   }
// ];

// const Aptitude = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const toggleTopic = (index) => {
//     setOpenIndex(openIndex === index ? null : index); // open/collapse
//   };

//   return (
//     <section className="aptitude-section">
//       <h2>Aptitude Questions</h2>

//       {aptitudeData.map((section, idx) => (
//         <div key={idx} className="aptitude-card">
//           {/* Only topic visible initially */}
//           <h3 className="topic-title" onClick={() => toggleTopic(idx)}>
//             {section.topic} <span className="arrow">{openIndex === idx ? "▲" : "▼"}</span>
//           </h3>

//           {/* Questions appear only when topic clicked */}
//           {openIndex === idx && (
//             <ul>
//               {section.questions.map((q, i) => (
//                 <li key={i}>{q}</li>
//               ))}
//             </ul>
//           )}
//         </div>
//       ))}
//     </section>
//   );
// };

// export default Aptitude;

import React from "react";
import { useNavigate } from "react-router-dom";

const aptitudeData = [
  "Arithmetic",
  "Data Interpretation",
  "Verbal Ability",
  "Logical Reasoning",
  "Verbal Reasoning",
  "Nonverbal Reasoning"
];

const Aptitude = () => {
  const navigate = useNavigate();

  return (
    <section className="aptitude-section">
      <h2>Aptitude Topics</h2>
      <div className="aptitude-topics">
        {aptitudeData.map((topic, idx) => (
          <div
            key={idx}
            className="aptitude-topic-card"
            onClick={() => navigate(`/aptitude/${topic.toLowerCase().replace(/\s/g, '-')}`)}
          >
            <h3>{topic}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Aptitude;


