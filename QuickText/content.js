// This object will hold the snippets retrieved from storage for quick access.
let snippets = {};

// --- 1. Load Snippets and Listen for Updates ---

// Function to load snippets from storage
const loadSnippets = async () => {
    const response = await chrome.runtime.sendMessage({ action: 'getSnippets' });
    snippets = response.snippets || {};
    console.log('QuickText snippets loaded:', snippets);
};

// Listen for any changes in Chrome's storage.
// This ensures that if the user adds/deletes a snippet in the popup,
// this content script gets the updated list without needing a page refresh.
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync' && changes.snippets) {
        snippets = changes.snippets.newValue || {};
        console.log('QuickText snippets updated:', snippets);
    }
});

// Initial load of snippets when the script is first injected into a page.
loadSnippets();


// --- 2. The Core Replacement Logic ---

// Listen for input events on the entire document. This is efficient.
document.addEventListener('input', (event) => {
    const target = event.target;

    // Check if the event target is a valid text input area.
    // This now includes contenteditable divs, which are used in many rich text editors (like Gmail).
    const isEditable = target.isContentEditable || target.tagName.toLowerCase() === 'textarea' || target.type === 'text';
    if (!isEditable) {
        return;
    }

    // Get the text content depending on the element type.
    const text = target.isContentEditable ? target.textContent : target.value;
    
    // The regular expression now looks for our new '/' trigger.
    // It finds a slash, captures the shortcode (one or more non-space characters), and ends with a space.
    const match = text.match(/\/(\S+)\s/);

    if (match) {
        const shortcode = match[1];
        if (snippets[shortcode]) {
            const sentence = snippets[shortcode];
            
            if (target.isContentEditable) {
                // For contenteditable divs, we need to use the Selection API for a reliable replacement.
                // This correctly places the cursor after the inserted text.
                const selection = window.getSelection();
                const range = selection.getRangeAt(0);
                
                // Find the start of our matched text (e.g., "/sig ")
                const matchIndex = text.lastIndexOf(match[0]);
                range.setStart(range.startContainer, matchIndex);
                range.setEnd(range.startContainer, matchIndex + match[0].length);
                
                // Replace the range content with our sentence
                range.deleteContents();
                range.insertNode(document.createTextNode(sentence));
                
                // Move the cursor to the end of the inserted text
                range.collapse(false);
            } else {
                // For standard inputs and textareas, a simple value replacement works.
                target.value = text.replace(match[0], sentence);
            }
        }
    }
});