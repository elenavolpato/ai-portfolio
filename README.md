# Elena Volpato — AI Portfolio

A personal portfolio where the homepage is a chat interface. An AI assistant,
briefed with Elena's real bio, skills, experience, and project list, answers
visitor questions in first person and renders rich inline cards (projects,
skills grid, contact card) alongside plain conversational replies.

Built with Vue 3 (`<script setup>`) + Vite + Pinia, talking directly to the
Gemini API (`gemini-2.5-flash`) from the browser.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Get a free Gemini API key at [aistudio.google.com](https://aistudio.google.com)
   (no credit card needed — 1,500 requests/day on `gemini-2.5-flash`).

3. Copy `.env.example` to `.env` and paste in your key:

   ```bash
   cp .env.example .env
   ```

   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

   `.env` is gitignored — never commit your real key.

4. Run the dev server:

   ```bash
   npm run dev
   ```

If `VITE_GEMINI_API_KEY` is missing, the chat still loads but replies with a
friendly fallback message instead of erroring out.

## Project structure

```
src/
  data/persona.js        # source of truth: bio, skills, experience, projects, contact
  services/gemini.js      # builds the system prompt + calls the Gemini REST API
  utils/parseResponse.js  # extracts ```project / ```skills / ```contact blocks from replies
  utils/markdown.js       # markdown-lite renderer (bold, links, line breaks) for chat text
  stores/chat.js          # Pinia store: message history, send/receive flow
  components/
    HeroSection.vue       # dark hero card with gradient name + node-graph illustration
    ChatWindow.vue         # message list, input, auto-scroll
    ChatMessage.vue        # one bubble: markdown text + any rich blocks
    ProjectCard.vue
    SkillsGrid.vue
    ContactCard.vue
    SuggestedPrompts.vue   # starter prompt chips for first-time visitors
```

## Updating the content

Edit `src/data/persona.js` — everything else (system prompt, cards) is derived
from it. A few fields are left as empty strings on purpose (project `live` /
`repo` links, `linkedin`, `github`, `resumeUrl`) since no URLs were supplied
for them; fill those in and the corresponding buttons/links will appear
automatically in the cards.

## How the rich content works

The Gemini system prompt (in `services/gemini.js`) instructs the model to
answer conversationally and, when relevant, append one fenced JSON block:

- ` ```project ` — a single project's `{name, description, tech, live, repo}`
- ` ```skills ` — `{groups: [{category, items}]}`
- ` ```contact ` — `{email, site, linkedin, github, resumeUrl}`

`utils/parseResponse.js` strips these fenced blocks out of the raw reply and
returns the leftover prose plus a list of typed blocks; `ChatMessage.vue`
renders the prose as a normal bubble and each block as its matching card
component.
