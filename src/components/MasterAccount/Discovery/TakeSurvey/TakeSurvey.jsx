import React, { useState } from "react";

import "./TakeSurvey.scss";
const TakeSurvey = ({ survey, setFinishSurvey, setFinishedSurveyValues }) => {
  const [answers, setAnswers] = useState({});

  const handleSubmit = () => {
    setFinishedSurveyValues(answers);
    setFinishSurvey(true);
  };

  const displayAllQuestions = () => {
    return survey.map((question) => {
      return (
        <div className="survey__wrapper">
          <div
            className="survey__question-wrapper"
            key={`Take Survey question ${question}`}
          >
            <input
              onChange={(e) => {
                let newAnswers = answers;
                newAnswers[question] = e.target.value;
                setAnswers(newAnswers);
              }}
              type="text"
            />
          </div>
          <label htmlFor="">{question}</label>
        </div>
      );
    });
  };
  return (
    <div className="survey">
      <h1>Take Survey</h1>
      <div>{displayAllQuestions()}</div>
      <div className="survey__button-wrapper">
        <button className="survey__button" onClick={handleSubmit}>
          Submit Survey{" "}
        </button>
      </div>
    </div>
  );
};

export default TakeSurvey;
