// Demo for what BusinessCanvas Url comes back allQuestions

let Url = {
  questions: { problemsFromQ: { problem1: { description: "", solution: "" } } },
};

const industries = {
  "Natural Resources and Mining": {
    problems: {
      problem1: {
        solution1: {
          Marketing: { source: "url" },
          Design: "URL",
          Dev: "URL",
          bizDev: "URL",
        },
        solution2: {
          Marketing: "URL",
          Design: "URL",
          Dev: "URL",
          bizDev: "URL",
        },
      },
    },
    BusinessCanvas: ["Url", "Url", "Url", "Url", "Url", "Url"],
    standardQuestions: [
      "Tell me about your company.",

      "Tell me about your role. What do you do day-to-day?",

      "What metrics are you responsible for?",

      "Tell me about your goals (financial, customer-related, operational).",

      "When do you need to achieve these goals by?",

      "What problem are you trying to solve?",

      "Are you having problems in [area as relates to the product]?",

      "What’s the source of that problem?",

      "Why is it a priority today?",

      "Why hasn’t it been addressed before?",

      "What do you think could be a potential solution? Why?",

      "What would a successful outcome look like?",

      "If you didn’t choose a product, do you have a plan in place to address this problem?",

      "What are your primary roadblocks to implementing this plan?",

      "What’s your timeline for implementation?",

      "Is this problem funded?",

      "Whose budget does the funding come from?",

      "Is the budget owner an “executive sponsor”?",

      "Who else will be involved in choosing a vendor?",

      "Do you have written decision criteria for choosing a vendor? Who compiled these criteria?",

      "Have you purchased a similar product before?",

      "Is this a competitive situation?",

      "What’s the process for actually purchasing the product once you decide on it? Are there legal or procurement reviews?",

      "What are potential curve balls?",

      "How can I help make this easy?",

      "How will this solution make your life better?",

      "What are your organization's goals for the year?",

      "If you implement this solution, how do you hope things are different in one year?",
    ],
    // standardQuestions: [BusinessCanvas[0].questions],
  },
};

export const generateQuestionPath = (industry) => {
  // start off with industry
  // Narrow down all posable questions to ask
  // make a list of all questions
  // Ai / by hand
  // generate a survey that has all of the
  // questions as well as dynamic paths based upon the answers
  // the output of the survey will generate a
  // custom miro starting point with mostly
  //   filed in felids as well as a object
  //   with dev solutions to be used to generate a site
  debugger;
  let questions = industries[industry].standardQuestions;

  let allQuestions = questions.map((obj) => {
    return obj.descriptions;
  });
  let filteredQ = new Set(allQuestions);
  return filteredQ;
};

// let restaurantX = generateQuestionPath("restaurant");

// let generateSurvey = (filteredQuestions) => {
//   return generateSurvey(filteredQuestions);
// };

// let survey = generateSurvey(restaurantX);

// let generateUrl = (a) => {
//   debugger;
//   return a;
// };
// let sendEmail = (a) => {
//   debugger;
//   return a;
// };
// const sendSurvey = (email) => {
//   let url = generateUrl();
//   let res = sendEmail(email, url);
//   return res.promise;
// };

// const takeSurvey = async (questions, email) => {
//   return await generateSurvey(questions, email);
// };

// let email = "";
// let questions = "";

// let finishedSurvey = takeSurvey(questions, email);

// const miroOutput = finishedSurvey.miro;
// const devOutput = finishedSurvey.dev;
