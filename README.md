# AI Mission Control

AI Mission Control is a static HTML, CSS, and JavaScript progress tracker for an AI learning path. It runs fully in the browser, stores progress in `localStorage`, and does not require a backend, build step, account, or external service.

## Open Locally

Open this file in a browser:

```text
mission-control/index.html
```

You can also serve the folder with any static file server and visit:

```text
mission-control/
```

## Features

- XP, level, badges, and next-mission dashboard
- Mission board with start, complete, and reset controls
- Mission detail view with GPT prompts, Codex prompts, steps, checklist, and reflection questions
- Skill tree progress across Prompting, Codex, Automation, Agents, Business Workflows, and Evaluation & Ethics
- Boss battles and final capstone tracking
- JSON export and import for progress backups

## Deployment

This project is ready for GitHub Pages because it is static. The root `index.html` redirects visitors to the app in `mission-control/`.

Recommended GitHub Pages settings:

- Source: deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

After publishing, the app should be available at the repository's GitHub Pages URL.

## Privacy

Progress is stored only in the visitor's browser through `localStorage`. No progress data is sent to a server.

