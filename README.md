

# Text Editor JS

A simple-but-capable browser-based rich text editor built with HTML, CSS & JavaScript.

## 🚀 Overview

This project is a web-based text editor that offers features such as creating a new file, saving as text, saving as PDF, applying different heading levels (Heading 1 to Heading 6), changing font size (extra small → big), and setting background.
From the landing page I could see:

> *File | New File | Save as text | Save as pdf | Format heading 1 heading 2 …* ([anandjha7.github.io][1])
> So this gives a lightweight UX for quick editing and export.

## ✅ Key Features

* Create a **New File** (clear the editor)
* Save the document as **plain text** (.txt)
* Save the document as **PDF** (via browser PDF export)
* Apply formatting:

  * Headings: H1-H6
  * Paragraph style
* Change **Font Size**: Extra small → Small → Medium → Large → Extra large → Big
* Change **Background** (presumably background colour)
* Very light dependency: runs purely in browser (HTML + JS + CSS)
* Ideal for quick drafting, note-taking or basic editing tasks.

## 📦 Getting Started

### Prerequisites

* A modern web browser (Chrome, Firefox, Edge, Safari)
* If you edit the source, optionally a simple web server (or use GitHub Pages)
* Basic familiarity with HTML/JS if you plan to extend it.

### Installation

1. Clone or download the repository:

   ```bash
   git clone https://github.com/anandjha7/Text_Editor_JS.git
   ```
2. Open `index.html` (or the main HTML) in your browser.
3. (Optional) If you want to host it locally via server:

   ```bash
   cd Text_Editor_JS
   # Use any simple server, e.g., python:
   python3 -m http.server 8000
   ```

   Then open `http://localhost:8000` in browser.

### Usage

* Click **New File** to start fresh.
* Use the **Save as text** button to download a `.txt` file.
* Use the **Save as PDF** button (or browser print → Save as PDF) to export.
* Use the **Format** dropdown or toolbar to apply heading styles (H1–H6) or paragraph.
* Use **Font Size** selector to change size.
* Use **Background** to select the editor’s background.
* Edit content directly, format as needed, then export or save.

## 🛠 Architecture / Structure

* `index.html` — the main UI page with editor area and toolbar.
* `styles.css` (or equivalent) — CSS for layout, font styles, sizes, background options.
* `script.js` (or similar) — JavaScript implementing: new file clearing, saving as text, saving as PDF interface, formatting commands (via `document.execCommand` or similar APIs).
* Possibly utility functions for download, file creation etc.

## 📌 Why Use This Editor?

* **Lightweight**: No heavy frameworks or dependencies.
* **Browser-only**: Works offline without server back-end.
* **Export friendly**: Allows saving content quickly in text or PDF.
* **Customizable**: You can easily extend toolbar options (e.g., bold, italic, underline) or add more formats.
* **Great for learning**: If you’re exploring how to build your own rich-text editor in JS, this is a good base.

## 💡 Potential Improvements & Roadmap

* Add **bold, italic, underline** controls.
* Add **list support** (bulleted, numbered).
* Add **undo/redo** functionality.
* Add **image insertion** (drag & drop or upload).
* Add **theme support** (dark mode / light mode).
* Improve **PDF export** to include styles/fonts, not just raw print.
* Persisting files via localStorage or back-end (for saving and re-loading).
* Keyboard shortcuts (Ctrl+S to save, Ctrl+Z to undo).
* Accessibility improvements (ARIA labels, keyboard navigation).
* Packaging as a reusable component or plugin.

