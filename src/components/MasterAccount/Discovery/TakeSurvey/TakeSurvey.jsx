import React, { useState } from "react";

const TakeSurvey = ({ survey, setFinishSurvey, setFinishedSurveyValues }) => {
  const [answers, setAnswers] = useState({});

  const handleSubmit = () => {
    setFinishedSurveyValues(answers);
    setFinishSurvey(true);
  };

  const displayAllQuestions = () => {
    return survey.map((question) => {
      return (
        <div key={`Take Survey question ${question}`}>
          <label htmlFor="">{question}</label>
          <input
            onChange={(e) => {
              let newAnswers = answers;
              newAnswers[question] = e.target.value;
              setAnswers(newAnswers);
            }}
            type="text"
          />
        </div>
      );
    });
  };
  return (
    <div>
      <h1>Take Survey</h1>
      {displayAllQuestions()}
      <button onClick={handleSubmit}>Submit Survey </button>
    </div>
  );
};

export default TakeSurvey;
