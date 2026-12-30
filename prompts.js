import prompt from "prompt";

prompt.message = "";

const contactQuestions = [
  { name: "name", description: "Contact Name" },
  { name: "number", description: "Contact Number" },
  { name: "email", description: "Contact Email" },
];

const continueQuestion = [
  { name: "again", description: "Continue? [y to continue]" },
];

export const askContact = async () => {
  prompt.start();
  return prompt.get(contactQuestions);
};

export const askToContinue = async () => {
  prompt.start();
  const { again } = await prompt.get(continueQuestion);
  return again.toLowerCase() === "y";
};
