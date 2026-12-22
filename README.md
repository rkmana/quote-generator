# Small Hours · Quote Generator

An editorial-style quote generator with 28 original lines across five categories: Perspective, Calm, Focus, Courage, and Creativity. The collection is bundled with the app, so a network request never stands between you and a quote.

**[Open the live demo](https://rkmana.github.io/quote-generator/)**

## What you can do

- Filter by category and shuffle without seeing the same quote twice in a row.
- Save, reopen, or remove favorites. They stay in the current browser and don’t sync across devices.
- Copy a quote or open an X share draft. The app never posts on your behalf. If automatic copy is blocked, select the quote from the manual copy dialog.
- Use the controls by keyboard. Quote transitions respect the browser’s reduced-motion setting.

## Run locally

```sh
git clone https://github.com/rkmana/quote-generator.git
cd quote-generator
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Opening `index.html` directly also displays quotes, but clipboard and local storage support can vary for local files.

## Run the tests

With Node.js installed:

```sh
node --test tests/quote.test.cjs
```

The tests cover the bundled catalog, category-aware shuffle, recovery from corrupt saved data, and share-link encoding. For a browser smoke test, switch categories, shuffle twice, save a quote, reload, reopen it from **Saved**, and try **Copy** and **Share**.

The app uses plain HTML, CSS, and JavaScript. No dependencies, API key, or build step are required. [MIT license](LICENSE).
