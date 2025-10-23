# CodeThinker — AI-Powered Code Reviewer

CodeThinker is a lightweight React application that uses the Google GenAI (Gemini) model to review, fix, and optimize source code. It provides a Monaco-based editor, language selector, and three AI-driven actions: Review, Fix Code, and Optimize Code. The UI supports light/dark themes and includes an About page.

---

## Features

- Monaco editor with language selection (JavaScript, Python, Java, C#, C++, PHP, Ruby, Go, Swift, Rust, TypeScript, etc.).
- Review: Deep code review that lists issues and improvement suggestions.
- Fix Code: Lists errors/bugs and returns a corrected code block.
- Optimize Code: Proposes an optimal approach and returns a production-ready optimized implementation, with complexity analysis.
- Light/Dark theme toggle (persisted to localStorage).
- Simple client-side routing for Home and About.
- Markdown-rendered AI responses.

---

## Quick Start

Prerequisites:
- Node.js (14+ recommended)
- npm or yarn

1. Clone the repo (or open the project folder).
2. Install dependencies:
   npm install
   or
   yarn

3. Set the Google API key:
   - Create a `.env` file at the project root (same folder as package.json).
   - Add the key as:
     REACT_APP_GOOGLE_API_KEY=YOUR_API_KEY_HERE
   - Do not commit `.env`. Add it to `.gitignore`.
   - Restart the dev server after editing `.env`.

   Note: If you use Vite, prefer `VITE_GOOGLE_API_KEY`. The app resolves both in several environments.

4. Run the dev server:
   npm start
   or
   yarn start

---

## Usage

1. Select the target language from the dropdown.
2. Paste or type your code into the left editor pane.
3. Use the buttons:
   - Review — get rating, issues, suggestions, and explanations.
   - Fix Code — lists errors and returns a corrected code block (fenced).
   - Optimize Code — proposes an optimal approach and a production-ready optimized implementation with complexity analysis.
4. Toggle theme using the icon in the navbar. Theme selection is persisted to localStorage.
5. Use the About link in the navbar to read more about the app.

Responses from the AI are rendered as Markdown in the right pane.

---

## Important Implementation Notes

- API key usage is client-side in this project for development convenience. For production, host requests server-side or use a secure proxy to avoid exposing API keys to the browser.
- The app uses the `@google/genai` client and calls `ai.models.generateContent(...)`. Response shapes may differ; the app expects text output.
- Monaco editor theme is switched by passing `theme='vs-dark'` or `theme='vs-light'` based on the selected app theme.

---

## File Structure (important files)

- src/
  - App.jsx — main app, editor, actions, theme, routes
  - App.css — styling and light/dark theme overrides
  - components/
    - Navbar.jsx — top navigation and theme toggle
    - About.jsx — About content
  - index.js — app entry (typical create-react-app setup)
- .env — environment variables (create locally, not committed)

---

## Troubleshooting

- "API key missing" alert:
  - Ensure `.env` contains `REACT_APP_GOOGLE_API_KEY` (or set `VITE_GOOGLE_API_KEY` for Vite).
  - Restart the dev server after creating/updating `.env`.

- `process is not defined` or `import.meta` issues:
  - These can occur depending on the bundler. The app attempts to resolve env vars safely, but ensure the key is set for your environment.

- Monaco theming not updating:
  - Ensure the app's theme state is toggled; Monaco theme prop is set to `'vs-dark'` or `'vs-light'`.

- AI returns no useful content:
  - Check browser console for network errors.
  - Verify API key is valid and has quota/permissions.

---

## Security & Best Practices

- Never commit API keys. Use server-side proxies or secret management in production.
- Validate input before sending sensitive code externally if needed for compliance.

---

## License

MIT License — adapt as needed.

---

If you want, I can:
- Add example .env templates (and a .env.example).
- Add server-side example to proxy requests and keep keys secret.
- Add unit tests or integration tests for the main UI flows.