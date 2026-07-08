# Campus Nexus AI

A multi-page, AI-powered student ecosystem — with a real, working sign up,
login, dashboard, AI workspace, chatbot, and more. This is a fully static,
front-end project (HTML/CSS/JS, no build step, no server code) designed to
run entirely in the browser.

## How to run it

**Option A — just open it**
Double-click `index.html`. Everything works from the file system in most
browsers.

**Option B — local server (recommended)**
Some browsers restrict `localStorage` for pages opened directly from disk
(`file://`). If login/signup don't seem to save between pages, serve the
folder locally instead:

```
cd campus-nexus-ai
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

## What actually works (no external server or API key needed)

- **Sign up / Log in / Log out** — real accounts, created and stored in
  your browser's `localStorage`, with validation (email format, password
  length, matching confirm-password, duplicate-email checks). Sessions
  persist across page reloads and across all app pages.
  - A demo account is auto-created: `demo@campusnexus.ai` / `demo1234`
    (there's a "Use demo account" button on the login page).
- **Protected pages** — Dashboard, AI Workspace, Projects, Communities,
  Research Hub, Profile, Settings and Admin all check your session and
  redirect to `login.html` if you're not signed in.
- **Dark / light mode** — toggle in the navbar, topbar, or Settings; your
  choice is saved and applied on every page.
- **AI Mentor chatbot** — a real, rule-based conversational assistant
  (keyword + intent matching) that responds instantly in the AI Workspace.
  It runs 100% offline in the browser — it is not connected to an external
  LLM API, so treat it as a smart offline study companion rather than a
  general-purpose chatbot.
- **AI Workspace text tools** — genuinely computed from whatever text you
  paste or upload (a `.txt`/`.md` file, or a `.pdf` via pdf.js):
  - **Summary** — frequency-based extractive summarization (picks the
    most information-dense sentences from your actual text).
  - **Quiz** — fill-in-the-blank + multiple-choice questions generated
    from your text's real sentences and vocabulary.
  - **Mind Map** — an SVG graph built from your text's most frequent
    keywords.
  - **Translate** — a small offline EN→ES/FR dictionary that swaps
    recognized key terms; this is a genuine but limited demo, not a full
    machine-translation model (there's no internet-connected API in this
    build).
  - **Video Script** — a scene-by-scene storyboard built from the summary.
- **Interactive UI** — joining a community, posting a project, adding a
  skill to your profile, saving settings, and the admin table all update
  real in-memory/localStorage state and show toast confirmations.

## What's simulated / for demonstration only

- Dashboard stats, event lists, testimonials, pricing, and the "trending"
  projects/communities/papers are static demo content, not live data.
- There's no real backend, database, or payment processing — this is a
  front-end-only build. Wiring it to a real server would mean replacing
  `js/auth.js` with real API calls and adding your own backend for auth,
  storage, and any real AI model calls (translation, chat, etc.).

## File structure

```
campus-nexus-ai/
├── index.html          Landing page
├── login.html           Log in
├── signup.html          Sign up
├── dashboard.html        App: dashboard
├── workspace.html        App: AI workspace + chatbot
├── projects.html         App: project marketplace
├── communities.html      App: communities
├── research.html         App: research hub
├── profile.html          App: digital portfolio
├── settings.html         App: account settings
├── admin.html            App: admin dashboard
├── css/
│   └── style.css        All shared styles (glassmorphism, themes, layout)
└── js/
    ├── data.js           Icons + static demo data
    ├── auth.js           Real sign up / login / session logic
    ├── shared.js         Theme, sidebar/topbar, toasts, animations
    ├── chatbot.js        Rule-based AI Mentor chatbot
    ├── workspace.js      Real text tools (summary, quiz, mind map, etc.)
    └── pages.js          Per-page rendering (dashboard, projects, etc.)
```

## Security note

Passwords are lightly encoded (base64) for this demo, not hashed or
encrypted — that's fine for a local demo but should never be used as-is
in a real production login system.
