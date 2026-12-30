import { createObjectCsvWriter } from "csv-writer";

const DEFAULT_PATH = "./contacts.csv";

export const saveContact = async ({ name, number, email }, path = DEFAULT_PATH) => {
  const csvWriter = createObjectCsvWriter({
    path,
    append: true,
    header: [
      { id: "name", title: "NAME" },
      { id: "number", title: "NUMBER" },
      { id: "email", title: "EMAIL" },
    ],
  });

  await csvWriter.writeRecords([{ name, number, email }]);
};
