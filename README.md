# Security+ 701 Ports Quiz

A simple, single-page quiz to help memorize common ports and protocols for the **CompTIA Security+ (SY0-701)** exam.

## Purpose

This tool was built to support exam preparation by drilling the port numbers and protocols that appear on the Security+ 701 objectives. Instead of flipping through notes or flashcards, you can run through randomized questions, get immediate feedback, and see your score—all in the browser with no setup.

## Features

- **Configurable length** — Choose 5, 10, 15 questions, or all 28
- **Randomized order** — Questions shuffle each time you start a new quiz
- **Instant feedback** — Correct answers are highlighted in green; incorrect ones show the right answer
- **Score and grade** — Percentage, correct/total count, and a simple grade (Excellent / Good Job / Needs Work / Keep Studying)
- **Try again** — Restart and get a fresh set of questions without reloading the page

## How to Use

1. Open `index.html` in a modern browser (or serve the folder with any static file server).
2. Choose how many questions you want.
3. Click **Start Quiz**.
4. Enter the **port** and select the **protocol** (TCP, UDP, or TCP/UDP) for each service.
5. Click **Submit Answers** to see your score and which answers were correct.
6. Use **Try Again** to go back and start a new quiz.

No build step or dependencies—plain HTML, CSS, and JavaScript.

## Project Structure

```
ports/
├── index.html          # Main page and markup
├── css/
│   └── style.css       # Layout, theme, and quiz styling
├── js/
│   └── script.js       # Quiz logic, scoring, and UI behavior
└── README.md           # This file
```

## Tech Stack

- **HTML5** — Semantic structure and accessibility (ARIA, labels)
- **CSS3** — Custom properties, flexbox, animations, responsive layout
- **Vanilla JavaScript** — No frameworks; IIFE for scoping and event binding

## License

Use and modify as you like for personal study. Good luck on the exam.
