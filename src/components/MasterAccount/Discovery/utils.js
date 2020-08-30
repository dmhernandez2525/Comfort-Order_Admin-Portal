// Step 1
// start off with industry

// Step 2
// Narrow down all posable questions to ask

// Step 3
// make a list of all questions

// Step 4
// Ai / by hand
// generate a survey that has all of the
// questions as well as dynamic paths based upon the answers

// Step 5
// the output of the survey will generate a
// custom miro starting point with mostly
// filed in felids as well as a object
// with dev solutions to be used to generate a site

// Demo for what BusinessCanvas Url comes back allQuestions
// let Url = {
//   questions: { problemsFromQ: { problem1: { description: "", solution: "" } } },
// };

//  Mock Data
// TODO need to add more data
// TODO need to map out the structure
// TODO need to put this on the api
// TODO need to make an api call for the data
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

// Helpers
const generateMiro = (input) => {
  return {};
};

const generateDev = (input) => {
  return {};
};

export const generateQuestionPath = (industry) => {
  let questions = industries[industry].standardQuestions;
  return { questions: Object.keys(questions), questionData: questions };
};

export const generateSurvey = (filteredQuestions) => {
  // ToDo: make a survey more dynamic
  return filteredQuestions.questions;
};

export const generatePreDiscoveryResources = (finishedSurveyValues) => {
  // TODO THIS IS THE NEXT STEP
  let miro = generateMiro(finishedSurveyValues);
  let dev = generateDev(finishedSurveyValues);
  return { miro, dev };
};
