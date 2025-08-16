# QuickText - A Modern Text Expander Chrome Extension ⚡

QuickText is a completely rebuilt, modern text expander designed for speed and reliability. It helps you eliminate repetitive typing by replacing shortcodes (like `/email`) with full sentences or paragraphs, directly in your browser.

This project was built from the ground up to be more robust, compatible, and user-friendly than its predecessor, addressing key issues like data persistence and compatibility with modern web forms.



---
## ✨ Key Features

* **Wide Compatibility:** Works flawlessly on standard text boxes (`<input>`, `<textarea>`) and modern rich text editors (`contenteditable` elements) found in apps like Gmail, forums, and more.
* **Reliable Storage:** Uses modern `async/await` with the `chrome.storage.sync` API to prevent data loss and reliably sync your snippets across all your Chrome browsers.
* **Real-Time Updates:** Snippets are updated across all your open tabs instantly when you make a change in the popup—no page refresh needed!
* **Modern & Intuitive UI:** A clean, polished, and easy-to-use interface for managing your snippets.
* **Simple Import/Export:** Backup and restore your snippets using a simple, human-readable `.txt` file format.
* **Ergonomic Trigger:** Uses an easy-to-type `/` prefix to trigger your shortcuts.

---
## 🛠️ Installation

#### For Developers (Loading the extension locally)

1.  Download or clone this repository to your local machine.
2.  Open Google Chrome and navigate to `chrome://extensions`.
3.  Enable **Developer mode** by clicking the toggle switch in the top-right corner.
4.  Click the **"Load unpacked"** button.
5.  Select the `QuickText` project folder from your machine.
6.  The extension will now be installed. Make sure to pin it to your toolbar for easy access!

---
## 📖 How to Use

1.  **Pin the Extension:** After installing, click the puzzle piece icon 🧩 in your Chrome toolbar and pin **QuickText**.
2.  **Add a Snippet:**
    * Click the extension's icon to open the popup.
    * In the "Shortcode" field, enter a short, memorable word (e.g., `sig`).
    * In the "Full Sentence" field, enter the text you want it to expand to (e.g., `Best regards, Alex`).
    * Click the "Add Snippet" button.
3.  **Trigger the Expansion:**
    * Go to any webpage with a text field.
    * Type your trigger and shortcode, for example: `/sig`
    * Press the **spacebar**.
    * The text `/sig ` will be instantly replaced with "Best regards, Alex".

---
## 🔄 Import & Export

You can easily back up your snippets to a `.txt` file or import them on a new device.

* **Export:** Click the "Export" button in the popup to download a `quicktext_backup.txt` file.
* **Import:** Click the "Import" button and select your backup `.txt` file. Your snippets will be added to your existing list.

The file uses a simple and readable format:

```text
# QuickText Snippets
# Format: shortcode :: sentence
sig :: Best regards, Alex
email :: my.professional.email@example.com
