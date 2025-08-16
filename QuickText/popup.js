document.addEventListener('DOMContentLoaded', () => {
    // Get references to all the HTML elements we'll need to interact with
    const shortcodeInput = document.getElementById('shortcode-input');
    const sentenceInput = document.getElementById('sentence-input');
    const addButton = document.getElementById('add-btn');
    const snippetsList = document.getElementById('snippets-list');
    const exportBtn = document.getElementById('export-btn');
    const importBtn = document.getElementById('import-btn');
    const importFileInput = document.getElementById('import-file-input');

    // --- Core function to display snippets ---
    const displaySnippets = async () => {
        snippetsList.innerHTML = ''; // Clear the current list
        // Send a message to the background script to get the snippets
        const response = await chrome.runtime.sendMessage({ action: 'getSnippets' });
        const snippets = response.snippets;

        for (const shortcode in snippets) {
            const sentence = snippets[shortcode];

            const item = document.createElement('div');
            item.className = 'snippet-item';

            const text = document.createElement('div');
            text.className = 'snippet-text';
            text.innerHTML = `<strong>/${shortcode}</strong>: ${sentence}`;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'X';
            deleteBtn.title = `Delete /${shortcode}`;

            // Add event listener to the delete button
            deleteBtn.addEventListener('click', async () => {
                await chrome.runtime.sendMessage({ action: 'deleteSnippet', shortcode });
                displaySnippets(); // Refresh the list
            });

            item.appendChild(text);
            item.appendChild(deleteBtn);
            snippetsList.appendChild(item);
        }
    };

    // --- Event Listener for Adding a Snippet ---
    addButton.addEventListener('click', async () => {
        const shortcode = shortcodeInput.value.trim();
        const sentence = sentenceInput.value.trim();

        if (shortcode && sentence) {
            await chrome.runtime.sendMessage({ action: 'addSnippet', shortcode, sentence });
            shortcodeInput.value = '';
            sentenceInput.value = '';
            displaySnippets(); // Refresh the list
        }
    });

    // --- Event Listener for Exporting Snippets ---
    exportBtn.addEventListener('click', async () => {
        const response = await chrome.runtime.sendMessage({ action: 'getSnippets' });
        const snippets = response.snippets;
        
        let fileContent = "# QuickText Snippets\n# Format: shortcode :: sentence\n";
        for (const shortcode in snippets) {
            fileContent += `${shortcode} :: ${snippets[shortcode]}\n`;
        }

        const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `quicktext_backup_${Date.now()}.txt`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // --- Event Listeners for Importing Snippets ---
    importBtn.addEventListener('click', () => {
        importFileInput.click(); // Open the file picker
    });

    importFileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (e) => {
            const text = e.target.result;
            const newSnippets = {};
            const lines = text.split('\n');
            
            for (const line of lines) {
                // Ignore comments and empty lines
                if (line.startsWith('#') || !line.trim()) continue;
                
                const parts = line.split(' :: ');
                if (parts.length === 2) {
                    const shortcode = parts[0].trim();
                    const sentence = parts[1].trim();
                    if (shortcode && sentence) {
                        newSnippets[shortcode] = sentence;
                    }
                }
            }
            await chrome.runtime.sendMessage({ action: 'importSnippets', snippets: newSnippets });
            displaySnippets(); // Refresh the list
        };
        reader.readAsText(file);
        importFileInput.value = ''; // Reset for next import
    });

    // --- Initial Load ---
    // Display the snippets as soon as the popup is opened.
    displaySnippets();
});