// This function ensures that the initial storage is set up without overwriting existing data.
chrome.runtime.onInstalled.addListener(async () => {
  // Use async/await to get data
  const result = await chrome.storage.sync.get('snippets');
  if (result.snippets === undefined) {
    // If 'snippets' is not defined, initialize it as an empty object.
    await chrome.storage.sync.set({ snippets: {} });
    console.log('QuickText storage initialized.');
  }
});

// This is the main listener for any messages sent from other parts of the extension.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // We wrap the logic in a self-invoking async function to use await.
  (async () => {
    if (request.action === 'getSnippets') {
      const { snippets = {} } = await chrome.storage.sync.get('snippets');
      sendResponse({ snippets });
    } 
    else if (request.action === 'addSnippet') {
      const { snippets = {} } = await chrome.storage.sync.get('snippets');
      snippets[request.shortcode] = request.sentence;
      await chrome.storage.sync.set({ snippets });
      sendResponse({ status: 'success' });
    } 
    else if (request.action === 'deleteSnippet') {
      const { snippets = {} } = await chrome.storage.sync.get('snippets');
      delete snippets[request.shortcode];
      await chrome.storage.sync.set({ snippets });
      sendResponse({ status: 'success' });
    }
    else if (request.action === 'importSnippets') {
      const { snippets: currentSnippets = {} } = await chrome.storage.sync.get('snippets');
      const mergedSnippets = { ...currentSnippets, ...request.snippets };
      await chrome.storage.sync.set({ snippets: mergedSnippets });
      sendResponse({ status: 'success' });
    }
  })();

  // 'return true' tells Chrome that we will be sending a response asynchronously.
  return true;
});