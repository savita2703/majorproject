import React, { useState } from "react";

const hrQuestions = [
  {
    question: "Tell me about yourself.",
    tips: "Keep it professional. Mention your education, skills, and career goals. Avoid personal details like family background.",
    sampleAnswer: "I am a final year B.Tech student in Computer Science. I have strong skills in Java and web development. I have built projects like a college placement portal and an e-commerce website. I am looking for opportunities where I can apply my technical skills and grow professionally."
  },
  {
    question: "What are your strengths?",
    tips: "Pick 2-3 strengths relevant to the job. Back them up with examples.",
    sampleAnswer: "My biggest strengths are problem-solving and teamwork. During my final year project, I led a team of 4 members and we successfully delivered the project ahead of schedule. I also enjoy tackling coding challenges which has improved my analytical skills."
  },
  {
    question: "What are your weaknesses?",
    tips: "Be honest but show you are working on improving. Never say 'I have no weaknesses'.",
    sampleAnswer: "I tend to be a perfectionist, which sometimes makes me spend more time on tasks than needed. However, I have been working on time management and setting realistic deadlines for myself."
  },
  {
    question: "Why should we hire you?",
    tips: "Align your skills with the job requirements. Show enthusiasm and value you can bring.",
    sampleAnswer: "I bring a combination of technical skills and eagerness to learn. My project experience has prepared me for real-world challenges, and I am committed to contributing to the team's success from day one."
  },
  {
    question: "Where do you see yourself in 5 years?",
    tips: "Show ambition but keep it realistic. Align your goals with the company's growth.",
    sampleAnswer: "In 5 years, I see myself as a senior developer or team lead, having gained deep expertise in my domain. I want to grow with the company and take on more responsibilities over time."
  },
  {
    question: "Why do you want to work at our company?",
    tips: "Research the company beforehand. Mention specific things you admire about the company.",
    sampleAnswer: "I admire your company's innovation and work culture. The projects your team is working on align with my interests, and I believe this is the right place for me to grow and make meaningful contributions."
  },
  {
    question: "How do you handle pressure or stressful situations?",
    tips: "Give a concrete example. Show that you stay calm and focused.",
    sampleAnswer: "During my final semester, I had to manage my project, exams, and placement preparation simultaneously. I created a structured schedule, prioritized tasks, and stayed focused. This helped me perform well in all areas."
  }
];

const HRQuestions = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="arithmetic-section">
      <h2>HR Interview Preparation</h2>

      {hrQuestions.map((q, idx) => (
        <div className="question-card" key={idx}>
          <h3
            onClick={() => toggleQuestion(idx)}
            style={{ cursor: "pointer" }}
          >
            {`Q${idx + 1}: ${q.question}`}
            <span style={{ float: "right", color: "#00796b" }}>
              {openIndex === idx ? "▲" : "▼"}
            </span>
          </h3>

          {openIndex === idx && (
            <div style={{ textAlign: "left", marginTop: "15px" }}>
              <div style={{
                background: "#e8f5e9",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "10px"
              }}>
                <strong>Tips:</strong>
                <p style={{ margin: "5px 0 0", color: "#333" }}>{q.tips}</p>
              </div>

              <div style={{
                background: "#e3f2fd",
                padding: "15px",
                borderRadius: "10px"
              }}>
                <strong>Sample Answer:</strong>
                <p style={{ margin: "5px 0 0", color: "#333" }}>{q.sampleAnswer}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default HRQuestions;
