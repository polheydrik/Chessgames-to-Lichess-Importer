# Chessgames to Lichess Importer

<img src="icon.png" alt="Description" width="200" height="200">

A lightweight browser extension that instantly exports chess matches from [chessgames.com](https://www.chessgames.com/) straight into the [lichess.org](https://lichess.org/) analysis board with a single click.

## Features
* **One-Click Import:** No more highlighting, copying, and pasting PGN text manually.
* **Instant Analysis:** Automatically opens a new tab, pastes the game into Lichess, and submits the form for immediate engine evaluation.
* **Secure & Local:** Uses your browser's local storage to transfer the data. No third-party servers or tracking involved.

## How It Works
Due to strict CORS (Cross-Origin Resource Sharing) and CSRF security policies on Lichess, extensions cannot simply POST data to the Lichess API from another website's background script. 

To solve this, the extension uses the following flow:
1. Grabs the hidden PGN data from the `chessgames.com` DOM (`<div id="olga-data" pgn="...">`).
2. Temporarily saves the PGN to `chrome.storage.local`.
3. Opens a new tab to the official `https://lichess.org/paste` page.
4. Injects a content script that automatically populates the text area and submits the form, clearing the storage afterward.

## Installation

Since this is a custom extension, you will need to install it in "Developer Mode" on your Chromium-based browser (Chrome, Edge, Brave, Opera, etc.).

1. **Download the files:** Save all the files (`manifest.json`, `background.js`, `lichess_paste.js`, and `icon.png`) into a single folder on your computer.
2. **Open the Extensions page:** 
   * *Chrome / Brave:* Type `chrome://extensions/` in your URL bar.
   * *Edge:* Type `edge://extensions/` in your URL bar.
3. **Enable Developer Mode:** Turn on the "Developer mode" toggle switch (usually located in the top right corner).
4. **Load the Extension:** Click the **"Load unpacked"** button (top left) and select the folder containing your extension files.

## Usage

1. Pin the extension to your browser toolbar for easy access
2. Navigate to any chess game on [chessgames.com](https://www.chessgames.com/)
3. Click the extension icon in your toolbar.
4. A new tab will open, and within a split second, the game will be loaded into the Lichess analysis board

## File Structure

* `manifest.json` - Configuration file defining permissions and scripts.
* `background.js` - The service worker that extracts the PGN on click and opens the Lichess tab.
* `lichess_paste.js` - The content script that runs on Lichess to automate the form submission.
* `icon.png` - The icon displayed in your browser toolbar.

## License
This project is open-source and free to use or modify.