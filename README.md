# Quizz Web Page

[![Hub](https://img.shields.io/badge/listed%20on-Hub-5b6cff)](https://tdouillard.github.io/hub/)
[![tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Ftdouillard%2Fquizz-web-page%2Fbadges%2Ftests.json)](https://github.com/tdouillard/quizz-web-page/actions/workflows/ci.yml)
[![coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Ftdouillard%2Fquizz-web-page%2Fbadges%2Fcoverage.json)](https://github.com/tdouillard/quizz-web-page/actions/workflows/ci.yml)
[![CI](https://github.com/tdouillard/quizz-web-page/actions/workflows/ci.yml/badge.svg)](https://github.com/tdouillard/quizz-web-page/actions/workflows/ci.yml)

<!-- hub: kind=game icon=quiz en="Quiz rendered as a web page" fr="Quiz affiché comme page web" de="Quiz als Webseite" -->

**Live:** https://tdouillard.github.io/quizz-web-page/

A modular quiz web app built with Vite. It renders interactive quizzes from JSON data and supports several question types, for anyone who wants to build or extend a browser quiz.

## Screenshots

| Question | Answering | Results |
|---|---|---|
| ![Question](screenshots/home.png) | ![Answering](screenshots/play.png) | ![Results](screenshots/result.png) |

## Features

- 📝 **Several question types**: Multiple Choice, Single Choice, Text Input and Dropdown Choice
- 🔧 **Modular architecture**: add new question types as renderer plugins
- 📊 **Progress tracking**: live progress bar and completion statistics
- ⏱️ **Timer**: time taken to complete the quiz
- 🔄 **Navigation**: move between questions and review answers on the results page
- 📱 **Responsive design**: clean, mobile-friendly interface

## Getting started

### Prerequisites

- Node 22+

### Setup

```sh
git clone https://github.com/tdouillard/quizz-web-page.git
cd quizz-web-page
npm install
```

### Run

```sh
npm run dev       # http://localhost:5173/quizz-web-page/
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Pushes to `dev` build `dist/` and deploy it with GitHub Pages (Actions).

### Test

```sh
npm run test:run  # unit tests, single run
npm run coverage  # unit tests with coverage (coverage/lcov.info)
npm run test:ci   # what CI runs: coverage plus junit.xml for the Hub test badges
npm test          # unit tests in watch mode
npm run lint      # ESLint
```

## Quiz JSON format

See [sampleData](src/sampleData.js) for complete examples.

```json
{
  "name": "My Quiz Title",
  "Questions": [
    {
      "name": "Question text here?",
      "type": "Multiple Choice",
      "answer": ["Option 1", "Option 2", "Option 3"]
    },
    {
      "name": "Single selection question?",
      "type": "Single Choice",
      "answer": ["Choice A", "Choice B", "Choice C"]
    },
    {
      "name": "What is your answer?",
      "type": "Input",
      "answer": ["Expected answer text"]
    }
  ]
}
```

### Supported question types

- **Multiple Choice**: checkboxes allowing multiple selections
- **Single Choice**: radio buttons for a single selection
- **Input**: text field for free-form answers
- **Dropdown Choice**: one or more dropdowns to pick from a list

### Extending with new question types

See [EXTENDING.md](EXTENDING.md) for step-by-step instructions on adding a custom question type.

## Project structure

```
index.html            page shell (header, question container, navigation)
style.css             styles
src/main.js           app entry: wires core, renderer and progress together
src/QuizzCore.js      quiz data and navigation
src/QuizzRender.js    rendering with pluggable question types
src/QuizzProgress.js  answers and completion tracking
src/renderers/        one renderer per question type, plus the results page
src/sampleData.js     sample quizzes
src/__tests__/        Vitest unit tests
```

## Roadmap

- Picture renderer
- Audio renderer
- Multiple sections
- Show the result directly on each question

## Contributing

1. Create a branch: `feat/<topic>` or `fix/<topic>`.
2. `npm run test:run` passes and coverage does not drop.
3. Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. Open a PR with a short description, and a screenshot for UI changes.

Details in [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents: see [AGENTS.md](AGENTS.md).

## License

No license file yet: all rights reserved by the author.
