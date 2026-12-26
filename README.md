# Greek myths, all connected 希腊神话全关系

A web page in English and Chinese: 385 people of Greek myth, how they are tied to each other, and 97 stories.

## Open it

Go to https://yct4792-cpu.github.io/greek-myths/

To install it as an app on an iPhone, open that address in Safari, tap **Share**, then **Add to Home Screen**. On Android or a computer, open it in Chrome and choose **Install**. Open the app once while online; after that it also works offline, apart from links to other websites.

You can also download the files and open `index.html` in a browser.

## The files

| File | What it does |
| --- | --- |
| `index.html` | The skeleton of the page |
| `style.css` | How it looks. Colours are at the top |
| `app.js` | What it does: tabs, maps, trees, search, pop-up cards |
| `data.js` | People, ties and stories. Made by `source/build.py`, so change the source files and not this one |
| `icons.js`, `ship.js` | The drawings |
| `source/chars*.txt` | One line per person |
| `source/rels.txt` | One line per family, couple or other tie. The rules are at the top |
| `source/stories*.txt` | The stories: English, `--`, Chinese, then `~` lines for other versions. `{zeus}` makes a link |
| `source/build.py`, `source/layout.mjs` | Turn the text files into `data.js` (needs Python 3, Node and the package d3-force) |
| `manifest.webmanifest` | The app's name, colours and icons |
| `sw.js` | Keeps a copy on the device so the app opens offline |
| `icons/`, `fonts.css`, `fonts/` | The app icon, and the two typefaces, Alegreya and Alegreya Sans, with their licences |

The installed app shows a change the second time it is opened online.

## About the information

The stories are retold in new words, in December 2026. The families and main events were compared with English translations of 36 sections from 18 ancient works. The other references were not opened one by one. Where ancient writers disagree, the page says so.
