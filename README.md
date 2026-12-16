# Our Little Universe

A romantic, bilingual digital scrapbook built with HTML, CSS, and vanilla JavaScript. It runs locally without a build step or backend.

## Run it

1. Open `index.html` in a modern browser, or open the project folder in VS Code and use Live Server.
2. The experience begins with a sealed letter addressed to the configured recipient. Click the wax seal to open it and reveal the story.
3. Add `?type=birthday` to the URL for the birthday greeting. Anniversary is the default.

Google Fonts are optional network fonts. The site uses system fallbacks when offline. The supplied Myanmar TTF files are local.

## Project files

- `index.html` — semantic page structure and accessible controls.
- `css/style.css` — themes, typography, responsive layout, and motion.
- `js/config.js` — the single personalization object: names, dates, photos, and all messages.
- `js/script.js` — filters, gallery lightbox, notes, star interactions, counter, letter animation, optional audio, and navigation.
- `assets/images/` — local photos.
- `assets/audio/` — optional music and voice-note files.
- `fonts/` — supplied Myanmar typefaces.

## Personalize first

Edit `js/config.js`:

1. Set `recipientName`, `senderName`, and `nickname`.
2. Replace `occasion.anniversary` and `occasion.birthday` headline and intro text.
3. Replace each clearly marked `Sample memory · edit me` entry with a real title, date, category, description, location, quote, and local image path. These sample stories are not real memories.
4. Add photos to `assets/images/`, then set paths such as `assets/images/first-photo.jpg` in `heroImage`, `memories`, or `gallery`. An empty path shows a designed placeholder.
5. Set `relationshipStartDate` to your actual date in local date-time format, such as `2025-01-01T00:00:00`. It is empty by default and the counter shows an editable prompt until configured. Optional `milestones` and `anniversaryDate` are also in this file.
6. Edit `loveNotes`, `openWhenMessages`, `starMessages`, and `loveLetter` to change the personal messages. Myanmar copy uses the supplied Kalay, Pyu Pro, Waitzar, and Ayar fonts.
7. To enable music, set `enableMusic: true` and `musicFile: "assets/audio/our-song.mp3"`; add your own permitted audio file to `assets/audio/`. Set `voiceNoteFile` for an optional voice note. Controls stay hidden when no file is configured, and audio only starts after a click.
8. Choose `theme` as `lavender-dream`, `romantic-pink`, or `warm-sunset`. Visitors can also switch themes from the header.

Visitors can open **Customize** in the header to update the names, relationship date, letter, music and voice paths, gallery, and Open When notes. Changes preview immediately and save in that browser's local storage.

Use **Share this little world** in the Customize drawer to create a link and QR code containing those customizations. Keep the link reasonably short for cross-device sharing; oversized links use a same-browser local-storage fallback. QR generation loads the MIT-licensed QRCode.js script from cdnjs, so the QR needs an internet connection. Share links include the message and media paths, so anyone who receives a link can read them.

## Test on a phone

Use Live Server on the same Wi-Fi network and open its local address on the phone, or deploy a preview and open that URL. Check the welcome screen, navigation, filter chips, lightbox, note cards, stars, counter, and letter at narrow widths. Touch controls work without hover.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the project files.
2. In the repository, open **Settings → Pages**.
3. Select the main branch and root folder, then save.
4. Wait for GitHub Pages to provide the published URL.

GitHub Pages is public. Anyone with the URL may view the site and its photos or messages, so only publish content you are comfortable sharing. A static website is not private just because it has no backend.
