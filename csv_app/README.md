# CSV App

Aplicação de linha de comando em Node.js.

## Objetivo

Cadastrar contatos (nome, número e e-mail) pelo terminal e salvá-los em um arquivo CSV. Cada novo contato é adicionado ao final do arquivo, sem apagar os anteriores.

## Stack

- **Node.js** com JavaScript (ES Modules)
- **[prompt](https://www.npmjs.com/package/prompt)**: leitura dos dados no terminal
- **[csv-writer](https://www.npmjs.com/package/csv-writer)**: gravação do CSV
- **node:test**: testes automatizados, já incluído no Node.js

## Organização dos arquivos

```
csv_app/
├── index.js               Ponto de entrada
├── app.js                 Fluxo principal da aplicação
├── prompts.js             Perguntas feitas no terminal
├── person.js              Modelo do contato
├── contactRepository.js   Gravação no arquivo CSV
├── app.test.js            Testes automatizados
├── contacts.csv           Contatos salvos
├── package.json           Dependências e scripts
└── package-lock.json      Versões exatas das dependências
```

## Como rodar

Requer Node.js e npm (testado no Node.js 22). Dentro da pasta `csv_app`:

```bash
npm install
npm start
```

Exemplo de uso:

```
Contact Name: Maria
Contact Number: 11999990000
Contact Email: maria@exemplo.com
Maria Saved!
Continue? [y to continue]: n
```

Digite `y` para cadastrar outro contato. Qualquer outra resposta encerra a aplicação.

## Como testar

```bash
npm test
```

Os testes verificam o modelo do contato e a gravação no CSV. Eles usam um arquivo temporário e não alteram o `contacts.csv`.
