# Our Little World

A small, Slovenian-language web app for keeping a couple's memories, private notes, and shared wish list in one cozy place.

## Run it

Open `index.html` in a modern browser, or serve this folder with any static web server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## MVP features

- Home page with days together, saved memory count, and a daily memory.
- Photo gallery with albums, favorites, and comments.
- Private “open when…” notes.
- Shared wish list with completion tracking.
- Couple names and anniversary date settings.
- Responsive layout for desktop and mobile.

## Storage and privacy

This first version stores its data in the current browser's `localStorage`. Nothing is uploaded or synced, so each person currently sees data only in the browser where it was added. Clearing browser data removes saved memories and notes. The app does not yet provide accounts, device-to-device sharing, or a server-side backup.

Photos are resized in the browser before saving. Because browsers limit local storage, this prototype is best for a modest number of images.
