# Small Hours · Quote Generator

Small Hours is a lightweight, responsive quote generator with an editorial layout and a bundled collection of 28 original lines. It loads without an external quote feed, font service, API key, or signup.

- Browse five categories and shuffle without an immediate repeat.
- Save favorites locally and reopen or remove them from the Saved collection.
- Copy a quote, or open an X share draft. Nothing is posted automatically.
- If clipboard permission is unavailable, a manual copy dialog is provided.

## Run locally

Open `index.html` in a browser, or serve the directory with a local static server:

```sh
python -m http.server 8000
```

Open the localhost address your server prints. Clipboard and storage behavior on local files varies by browser; serving over localhost is recommended for testing.

## Tests

```sh
node --test tests/quote.test.cjs
```

The site is plain HTML, CSS and JavaScript. There is no build step.

