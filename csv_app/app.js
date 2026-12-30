import { Person } from "./person.js";
import { askContact, askToContinue } from "./prompts.js";
import { saveContact } from "./contactRepository.js";

export const startApp = async () => {
  let keepGoing = true;

  while (keepGoing) {
    const { name, number, email } = await askContact();
    const person = new Person(name, number, email);

    try {
      await saveContact(person);
      console.log(`${person.name} Saved!`);
    } catch (err) {
      console.error(err);
    }

    keepGoing = await askToContinue();
  }
};
