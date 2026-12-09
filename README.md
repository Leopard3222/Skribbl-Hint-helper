# Skribbl Hint Helper

A small panel for [skribbl.io](https://skribbl.io) that shows every word fitting the current hint and narrows the list as letters are revealed.

## Features

- **Reads the hint automatically.** No typing needed. The list updates as the game reveals letters.
- **About 5,800 built-in words**, the standard skribbl word list. Works offline, nothing to download.
- **One-click guessing.** Click a word to send it in chat. Shift+click copies it instead.
- **Skips wrong guesses.** Words other players already guessed in chat are crossed out and removed from the list. They reset each round.
- **Custom word support.** If the room uses custom words, paste them in (comma or line separated). They show first, highlighted in yellow, and are remembered for next time.
- **Manual mode.** Type your own hint pattern (like `_ _ a _ _`) if the game's hint can't be read. It switches back to automatic when the next hint appears.
- **Stays out of the way.** Drag the panel anywhere, or collapse it with the – button. Its position is remembered.
- **Private.** It only reads the skribbl page and makes no network requests of its own.

## Install

### Step 1: Get a userscript manager
Install one of these free browser extensions:
- **[Tampermonkey](https://www.tampermonkey.net/)** (recommended): Chrome, Edge, Firefox, Opera, Brave
- **[Violentmonkey](https://violentmonkey.github.io/)**: Chrome, Edge, Firefox

**Chrome / Edge users:** userscripts won't run until you allow them:
- Go to `chrome://extensions` (or `edge://extensions`), turn on **Developer mode** (top right), **or**
- Click **Details** on Tampermonkey and turn on **Allow User Scripts**.


### Step 2: Install the helper
1. **[Click here to install Skribbl Hint Helper](https://raw.githubusercontent.com/YOUR-USERNAME/skribbl-hint-helper/main/skribbl-hint-helper.user.js)**
2. Tampermonkey/Violentmonkey opens a page showing the script. Click **Install**.


### Step 3: Play
Go to [skribbl.io](https://skribbl.io) and join a game. The yellow **Hint Helper** panel appears on the right side of the screen.

### Didn't get an Install button?
If clicking the link just shows code, install it by hand:
1. Click the Tampermonkey/Violentmonkey icon in your toolbar → **Create a new script**.
2. Delete the example code that's already there.
3. Copy all the code from the link above and paste it in.
4. Press **Ctrl+S** to save.

(Scripts installed by hand don't update automatically. Use the link if you can.)

### Updates
If you installed using the link, updates are installed automatically when a new version is published here.

Updates install automatically when a new version is published here.


## Disclaimer

- This is an unofficial, fan-made tool. It is **not affiliated with, endorsed by, or connected to skribbl.io** or its creators. "skribbl.io" is used only to describe what the script works with.
- The script only reads what is already visible on your screen and types into the chat like you would. It does not hack, modify, or access the game's servers.
- Using helper tools may go against skribbl.io's rules or the spirit of fair play, and could get you kicked or banned from rooms. Use it in private games with friends who know you're using it.
- If skribbl.io changes its website, the helper may stop reading the hint until it's updated. You can still type the hint manually in the meantime.
- This software is provided **"as is", without warranty of any kind**.
- **By installing or using this script, you accept full responsibility for how you use it.** Any consequences, such as being kicked, banned, or reported, or any other issues, are **solely your own responsibility**. The author is not liable for anything that results from using it.
