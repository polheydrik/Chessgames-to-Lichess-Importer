// check if the extension saved a PGN for us to import
chrome.storage.local.get(['pendingPGN'], function(result) {
  if (result.pendingPGN) {
    const pgn = result.pendingPGN;
    
    // clear the storage immediately so it doesn't auto-paste if you visit this page normally later
    chrome.storage.local.remove('pendingPGN');

    // find the Lichess textarea and form using the IDs from the HTML
    const textArea = document.getElementById('form3-pgn');
    const form = document.querySelector('form.import');

    if (textArea && form) {
      // paste the PGN into the box
      textArea.value = pgn;
      
      // submit the form
      form.submit();
    }
  }
});