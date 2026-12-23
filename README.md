# BYUI Science Study Hub

A free, open-access static study website built for BYU-Idaho science students taking **BIO 180**, **BIO 181**, **CHEM 106**, **CHEM 352**, and **BIO 460**.

Designed to match the clean academic editorial style of [BYUI-premed-guide](https://github.com/mgenedavid/BYUI-premed-guide), with zero login wall, zero build step, and instant deployment on GitHub Pages.

## What's Inside
- **CHEM 352 (Organic Chemistry II):** Ready-made interactive flashcard trainer (24 starter cards, deck filters, *Predict Product* / *Name the Reagents* reverse mode, shuffle, keyboard shortcuts, *Still Learning* queue, and browse-all reference table) + PDF Notes Vault.
- **CHEM 106 (General Chemistry II):** Original ACS-style practice quiz engine (18 questions across 7 core topics, Study Mode with instant worked math OR Timed Sprint Mode, automatic weak-topic score breakdown, and retry-missed flow) + PDF Notes Vault.
- **BIO 180 (Introduction to Biology I):** Original TA-style exam practice questions (12 application & trap-spotting MCQs with distractor rationales) + PDF Notes Vault.
- **BIO 181 (Introduction to Biology II):** Clean, clutter-free PDF Notes Vault with inline preview and direct downloads.
- **BIO 460 (Human Anatomy with Lab):** Streamlined PDF Notes Vault separated by *Lecture Notes*, *Lab Practicals*, and *System Summaries*.

## Run Locally
Serve over HTTP (required for ES modules):
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Adding Your Notes, Flashcards & Questions
See [`HOW-TO-ADD-CONTENT.md`](HOW-TO-ADD-CONTENT.md) for step-by-step instructions (each edit takes ~30 seconds).

## Disclaimer & Integrity
This is an independent student/tutor-built resource, **not** an official BYU-Idaho website. All ACS-style and TA-style questions are original study problems—do not upload copyrighted official ACS exams or active/past university exam items.
