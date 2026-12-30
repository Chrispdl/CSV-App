import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Person } from "./person.js";
import { saveContact } from "./contactRepository.js";

test("Person usa campos vazios por padrão", () => {
  assert.deepEqual({ ...new Person() }, { name: "", number: "", email: "" });
});

test("saveContact adiciona contatos sem apagar os anteriores", async () => {
  // Usa uma pasta temporária para não alterar o contacts.csv real
  const dir = await mkdtemp(join(tmpdir(), "csv-app-"));
  const path = join(dir, "contacts.csv");

  try {
    await saveContact(new Person("Maria", "111", "maria@exemplo.com"), path);
    await saveContact(new Person("Ana", "222", "ana@exemplo.com"), path);

    assert.equal(
      await readFile(path, "utf8"),
      "Maria,111,maria@exemplo.com\nAna,222,ana@exemplo.com\n"
    );
  } finally {
    await rm(dir, { recursive: true });
  }
});
