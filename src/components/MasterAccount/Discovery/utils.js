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
    standardQuestions: {
      "Tell me about your company.": {
        problem1: { description: "", solution: "" },
      },

      "Tell me about your role. What do you do day-to-day?": {
        problem1: { description: "", solution: "" },
      },

      "What metrics are you responsible for?": {
        problem1: { description: "", solution: "" },
      },

      "Tell me about your goals (financial, customer-related, operational).": {
        problem1: { description: "", solution: "" },
      },

      "When do you need to achieve these goals by?": {
        problem1: { description: "", solution: "" },
      },

      "What problem are you trying to solve?": {
        problem1: { description: "", solution: "" },
      },

      "Are you having problems in [area as relates to the product]?": {
        problem1: { description: "", solution: "" },
      },

      "What’s the source of that problem?": {
        problem1: { description: "", solution: "" },
      },

      "Why is it a priority today?": {
        problem1: { description: "", solution: "" },
      },

      "Why hasn’t it been addressed before?": {
        problem1: { description: "", solution: "" },
      },

      "What do you think could be a potential solution? Why?": {
        problem1: { description: "", solution: "" },
      },

      "What would a successful outcome look like?": {
        problem1: { description: "", solution: "" },
      },

      "If you didn’t choose a product, do you have a plan in place to address this problem?": {
        problem1: { description: "", solution: "" },
      },

      "What are your primary roadblocks to implementing this plan?": {
        problem1: { description: "", solution: "" },
      },

      "What’s your timeline for implementation?": {
        problem1: { description: "", solution: "" },
      },

      "Is this problem funded?": {
        problem1: { description: "", solution: "" },
      },

      "Whose budget does the funding come from?": {
        problem1: { description: "", solution: "" },
      },

      "Is the budget owner an “executive sponsor”?": {
        problem1: { description: "", solution: "" },
      },

      "Who else will be involved in choosing a vendor?": {
        problem1: { description: "", solution: "" },
      },

      "Do you have written decision criteria for choosing a vendor? Who compiled these criteria?": {
        problem1: { description: "", solution: "" },
      },

      "Have you purchased a similar product before?": {
        problem1: { description: "", solution: "" },
      },

      "Is this a competitive situation?": {
        problem1: { description: "", solution: "" },
      },

      "What’s the process for actually purchasing the product once you decide on it? Are there legal or procurement reviews?": {
        problem1: { description: "", solution: "" },
      },

      "What are potential curve balls?": {
        problem1: { description: "", solution: "" },
      },

      "How can I help make this easy?": {
        problem1: { description: "", solution: "" },
      },

      "How will this solution make your life better?": {
        problem1: { description: "", solution: "" },
      },

      "What are your organization's goals for the year?": {
        problem1: { description: "", solution: "" },
      },

      "If you implement this solution, how do you hope things are different in one year?": {
        problem1: { description: "", solution: "" },
      },
    },
  },
};

export const generateQuestionPath = (industry) => {
  let questions = industries[industry].standardQuestions;
  return { questions: Object.keys(questions), questionData: questions };

  // let filteredQ = new Set(Object.keys(questions));
  // return filteredQ;

  // OLD
  let allQuestions = Object.keys(questions).map((question) => {
    let dic = questions[question].descriptions;
    return dic;
  });
  // let filteredQ = new Set(allQuestions);
};

export const generateSurvey = (filteredQuestions) => {
  // ToDo: make a survey more dynamic
  return filteredQuestions.questions;
  // return generateSurvey(filteredQuestions);
};

const generateMiro = (input) => {
  return {};
};
const generateDev = (input) => {
  return {};
};

export const generatePreDiscoveryResources = (finishedSurveyValues) => {
  let miro = generateMiro(finishedSurveyValues);
  let dev = generateDev(finishedSurveyValues);

  return { miro, dev };
};

// TODO add this after flow is made

// const generateUrl = (a) => {
//   debugger;
//   return a;
// };
// const sendEmail = (a) => {
//   debugger;
//   return a;
// };
// const sendSurvey = (email) => {
//   let url = generateUrl();
//   let res = sendEmail(email, url);
//   return res.promise;
// };

// export  const takeSurvey = async (questions, email) => {
//   return await generateSurvey(questions, email);
// };

// let restaurantX = generateQuestionPath("restaurant");
// let email = "";
// let Survey = generateSurvey(restaurantX, email);
// let finishedSurvey = generatePreDiscoveryResources(finishedSurveyValues)
// const miroOutput = finishedSurvey.miro;
// const devOutput = finishedSurvey.dev;
