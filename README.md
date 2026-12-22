# DevSnippets

I kept losing the small bits of code I reach for over and over: a debounce function, a safe way to read a nested key, the right `fetch` error handling. They ended up scattered across old projects, and random text files. DevSnippets is my fix for that: one place to browse, search, save and copy the snippets I actually use.

It comes with 400 hand-picked Python, SQL, JAVA and JavaScript snippets to start with, and you can add your own.


---

## What it does

- **Browse** a library of 200 Python Java, SQL and JavaScript snippets, each with a short explanation of when to use it.
- **Search** by title, by anything in the code itself or by programming language.
- **Filter** between *All*, *My Snippets* (the ones you've added) and *Bookmarks*.
- **Open a snippet** to see the full code with its formatting and indentation intact.
- **Copy** the code to your clipboard in one click.
- **Bookmark** the ones you come back to often.
- **Add your own** snippets with a title, code, an optional description and a language. The form tells you if you've missed something or reused a title.
- **Switch between light and dark mode.**

Everything you add or bookmark is saved in your browser, so it's still there next time you open the app. There's no account and no server: your snippets never leave your machine. everything is stored in localstorage so be careful when deleting browser data.

## Built with

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/) for the dev server and build
- [Tailwind CSS 4](https://tailwindcss.com/) for styling, with a small custom set of light and dark colour tokens
- Plain `localStorage` for saving

## Getting started

You'll need **Node.js 20.19+ or 22.12+**. Vite 8 won't run on older versions.

```bash
git clone https://github.com/RADYO-ACTIV/devsnippets.git
cd devsnippets
npm install
npm run dev
```

Then open the address Vite prints, usually <http://localhost:5173>.

### Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds a production version into `dist/` |
| `npm run preview` | Serves the production build locally so you can check it |
| `npm run lint` | Runs ESLint over the project |

## How it's organised

```
src/
├── App.jsx                 # App state: snippets, filters, search, which popup is open
├── main.jsx                # Entry point
├── index.css               # Tailwind setup and the light/dark colour tokens
├── assets/
│   └── snippets.json       # The 200 built-in snippets
├── components/
│   ├── Header.jsx          # Title, category menu, search and theme toggle
│   ├── Elements.jsx        # Small shared pieces: search box, category menu, the + button
│   ├── SnippetCard.jsx     # Snippet card in the list, and the full snippet popup
│   ├── AddSnippet.jsx      # The "Add Snippet" form
│   └── IconLibrary.jsx     # SVG icons (search, close, sun/moon, clipboard, bookmark)
└── utils/
    └── save.js             # Loading/saving to localStorage and turning form input into a snippet
```

## The snippet format

Every snippet, built-in or your own, looks like this:

```json
{
  "Title": "Safe Type Conversion Helper",
  "Content": "def to_int(value, default=None):\n    ...",
  "Description": "Wraps int() in a try/except so bad input returns a default instead of crashing.",
  "Language": "Python",
  "Bookmarked": false,
  "OwnedByMe": false
}
```

Titles must be unique, and the app checks this when you add a snippet.

To change the built-in library, edit `src/assets/snippets.json`. One catch: once the app has saved your data in the browser, it loads that saved copy instead of the JSON file. To see your JSON changes, clear the saved copy (see below).

## Starting fresh

Your snippets and bookmarks live in your browser's `localStorage` under the key `snippets`. To reset everything back to the original 200, open your browser's developer console on the app and run:

```js
localStorage.removeItem('snippets')
```

Then reload the page.

If the saved data ever gets corrupted, the app ignores it and falls back to the built-in snippets, so it won't break.

## Known issues

I'd rather be upfront about these:

- **The theme resets on reload.** Dark mode is the default and your choice isn't remembered yet.
- **The category menu only opens on hover**, so it's awkward on phones and doesn't work with a keyboard.
- **You can't edit or delete snippets yet.**
- Search only looks at titles and code, not descriptions or languages. youll have to select language first if you want to look through a specific language

## What's next

Roughly in order:

2. Edit and delete your own snippets
3. Remember the theme, and follow your system's light/dark setting by default
4. A category menu that works on touch and with the keyboard
5. Syntax highlighting
7. Import and export your snippets as a JSON file
8. Tests

## Contributing

It's a personal project, but issues and pull requests are welcome. If you spot a bug or have a snippet worth adding, open an issue. Please run `npm run lint` before sending a pull request.
