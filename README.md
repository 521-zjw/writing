# 学术类写作练习

A static practice site for Academic Writing. The layout follows a computer-based writing screen: a task label and countdown on top, the prompt on the left, the answer on the right, a live word count, and previous or next task controls.

The questions, charts and sample answers are **original practice items**. They are not official exam papers, not Cambridge materials, and not published past questions. The site is not an official product and does not use an official logo.

The practice score is calculated in the browser. It is an unofficial estimate, not an exam result.

## Run locally

Open `index.html` in a browser, or start a static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

Drafts and the last estimate are stored in `localStorage` on that browser. Nothing is uploaded.

## GitHub Pages

This folder is ready for a project site. Paths are relative.

1. Create a repository under the GitHub account you want to use.
2. Push this project to that repository.
3. In the repository settings, turn on GitHub Pages from the branch root (not a `/docs` folder).

A project site is served from `https://<user>.github.io/<repository>/`. Because the links are relative, the question bank, scripts and chart images keep working there.

A file named `.nojekyll` is included so GitHub Pages serves the files as plain static content.

## Question bank

- Task 1: 12 original prompts, with a chart for each. Types: line graph, bar chart, pie chart, table, process, map.
- Task 2: 18 original prompts. Types: opinion, discuss both views, advantages and disadvantages, problems and solutions or causes and effects, and two-part questions.

Each question has approach notes in Chinese, an answer box, a plain Band 6 model, a higher-band model, sentence patterns, and useful phrases. Prompts and models are in English.

## How the estimate works

After you finish an answer, the page scores it locally. Four rough bands, in steps of 0.5, are averaged and rounded to the nearest 0.5:

- Task achievement or task response: word count against 150 or 250, whether the answer has the shape the question asks for (overview, opinion, both views, advantages and disadvantages, causes and effects, or both parts), and whether key points for that question appear.
- Coherence and cohesion: paragraph breaks (a blank line between paragraphs) and variety of linking.
- Lexical variety: how varied the content words are, and whether one word is repeated too often.
- Sentence variety: mix of sentence lengths and use of longer or subordinate sentences. Punctuation is only a rough check.

The tool cannot judge whether the grammar is actually correct or whether an argument is persuasive. Very short answers, and answers written mainly in Chinese, are not given a band.
