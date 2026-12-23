# How to Add Your PDFs, Flashcards, and Questions

No build tools or backend required—everything lives in simple folders and JS data files.

---

## 1. Upload a PDF Note (All 5 Courses)
1. Copy your exported PDF into the matching course folder:
   - `assets/notes/chem-352/`
   - `assets/notes/chem-106/`
   - `assets/notes/bio-180/`
   - `assets/notes/bio-181/`
   - `assets/notes/bio-460/`
2. Open `js/data/courses.js` and find that course's `notes` array.
3. Either flip an existing slot to `ready: true` (and match the filename) or add a new entry:
   ```js
   {
     id: 'c352-exam1-review',
     title: 'Exam 1 Complete Review Packet',
     description: 'Aromaticity, resonance traps, and EAS mechanisms.',
     category: 'Exam 1',
     type: 'Review Packet',
     tags: ['High-Yield', 'Exam 1'],
     updated: 'Jan 2027',
     file: 'assets/notes/chem-352/exam-1-review.pdf',
     ready: true,
   }
   ```
Students immediately get both inline **View** and direct **Download**.

### Large PDFs (over 10 MB)?
Three easy options:
1. **Google Drive link:** Upload to Google Drive → *Share → Anyone with the link (Viewer)* → add `externalUrl: 'https://drive.google.com/file/d/YOUR_ID/view', ready: true` instead of `file`.
2. **Compress first:** Use Preview on Mac (*Export → Quartz Filter → Reduce File Size*) or iLovePDF/Adobe Compress to shrink GoodNotes/Notability PDFs under 10 MB.
3. **Upload directly on GitHub.com:** The GitHub web UI accepts up to **25 MB** per file (git CLI up to 100 MB) right inside `assets/notes/<course>/`.

---

## 2. Add Your Real CHEM 352 Flashcards
Open `js/data/chem352-cards.js` and append objects to `CHEM352_CARDS`:
```js
{
  id: 'oc-25',
  deck: 'Aromatics & EAS', // must match an item in CHEM352_DECKS (or add a new deck there)
  title: 'Diels–Alder Cycloaddition',
  substrate: 'Conjugated diene + dienophile',
  reagents: 'Heat (Δ)',
  product: 'Cyclohexene ring (endo favored)',
  mechanismNote: 'Concerted [4+2] pericyclic reaction. Electron-donating groups on the diene and EWG on the dienophile speed it up.',
}
```
Every card automatically works in **both** *Predict Product* and *Name the Reagents* modes!

---

## 3. Add More Quiz Questions (CHEM 106 or BIO 180)
- **CHEM 106:** `js/data/chem106-quiz.js` (`CHEM106_QUESTIONS`)
- **BIO 180:** `js/data/bio180-quiz.js` (`BIO180_QUESTIONS`)

Shape of each question (`answer` is **0-indexed**: `0 = A`, `1 = B`, `2 = C`, `3 = D`):
```js
{
  id: 'c106-19',
  topic: 'Equilibrium', // must match CHEM106_TOPICS / BIO180_TOPICS
  difficulty: 'Core',
  question: 'Your original question text here?',
  options: ['Choice A', 'Choice B', 'Choice C', 'Choice D'],
  answer: 2,
  explanation: 'Why C is right and why the tempting distractor is wrong.',
}
```

> **Quick Reminder:** Keep all CHEM 106 practice questions original (never upload official ACS exam items) and keep BIO 180 practice questions original (never upload actual past/active exam items).

---

## 4. Deploy Free on GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / root)**.
3. Your public link is live in ~1 minute for anyone to use!
