# HINDKO website
HTML, CSS and vanilla JS. Content is sourced from Wikipedia (CC BY-SA 4.0), Omniglot and other cited sources; every dictionary entry lists its source.
## Preview
    python3 -m http.server 8000   # then open http://localhost:8000
Opening files directly will not load the JSON data.
## Edit
data/*.json. Contact address: CONTACT_EMAIL in js/contact.js.
## Deploy
GitHub Pages: push this folder, Settings > Pages. Netlify: drag-and-drop the folder. Vercel: framework "Other".
## Images
The map loads from Wikimedia Commons (CC BY-SA 4.0). Put your own images in assets/images.

## Media
List videos/audio in data/media.json (kind, title, src, credit, page). Put files in assets/audio or assets/video. Only add recordings you may publish.
## Library
data/library.json; add `cover` (image URL or assets/images path) for book covers. Missing covers fall back to a typographic cover.

## Academy
24 grammar lessons are generated pages (lesson-NN-*.html). Practice questions live in data/grammar.json. Each lesson has a status: Verified, Partly verified or Needs research. Add sourced forms only.

## History and Origins
Pages: history.html, origins.html, tribes.html, dialects.html, timeline.html. Data: data/timeline.json and data/communities.json (each entry has a status: documented, claimed or debated, and a source). Add entries only with a source.

## Geographic distribution
geography.html with data/regions.json (district shares, speakers, dialects, sources and methodology). Percentages come only from published census figures; anything else is marked Unknown. To add a district, add an entry with its source and status (census, derived or unknown).

## Pronunciation and audio
Each dictionary entry shows sourced IPA, or an approximate reading guide (marked ≈) where no IPA was found. To add a recording, put the file in assets/audio and set the entry's `audio` field in data/dictionary.json (or data/sentences.json, data/media.json). A play button then appears. Only add recordings you have permission to publish.

## Speaker buttons and videos
Speaker buttons play data/*.json `audio` files if present, otherwise an approximate browser voice (Web Speech API; not a native Hindko voice). Videos are listed in data/media.json with several `sources` tried in order, and play inside the Audio page.

## Word Trainer and everyday sentences
trainer.html: flashcards and a word quiz built from data/dictionary.json (progress is saved in the browser). data/sentences.json items with group "Everyday" appear in the "Everyday sentences" section of more.html. Neelum Hindko entries come from Mir, Rashid & Khan (2017).

## Word pages
word-*.html (one per dictionary word) and words.html (the list) are generated from data/dictionary.json. Each page carries only that entry's sourced data, related words and links. Add new words to the JSON first, then regenerate the pages; do not create pages without real content.
