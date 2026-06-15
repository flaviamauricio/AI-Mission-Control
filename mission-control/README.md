# AI Mission Control

AI Mission Control is a local, browser-based progress tracker for the AI-Learning-Game folder. It uses plain HTML, CSS, and JavaScript. There is no backend, no React, and no account setup.

The project is also ready for static hosting with GitHub Pages. The repository root includes an `index.html` file that sends visitors to this dashboard.

## How to open it

1. Open the `AI-Learning-Game` folder on your computer.
2. Open the `mission-control` folder.
3. Double-click `index.html`.
4. The dashboard should open in your browser.

You can also drag `index.html` into a browser window.

## How progress is saved

Progress is saved in your browser with `localStorage`. That means:

- Your statuses, XP, badges, and skill progress stay saved on the same computer and browser.
- No data is sent anywhere.
- If you switch browsers, the new browser will not automatically have the same progress.

## How to export progress

1. Open `index.html`.
2. Click `Export JSON`.
3. Save the downloaded file somewhere safe.

The export file can be used as a backup or moved to another browser.

## How to import progress

1. Open `index.html`.
2. Click `Import JSON`.
3. Choose a previous AI Mission Control progress export.
4. The dashboard will reload with the imported mission statuses.

## How to reset progress

1. Open `index.html`.
2. Click `Reset All`.
3. Confirm the reset.

This resets mission statuses, XP, badges, skill progress, and boss battle progress in the current browser.

## How to add more missions later

Open `app.js` and find the `missions` array. Add a new mission object using the same pattern:

```js
{
  id: "new-mission-id",
  level: 1,
  name: "New Mission Name",
  goal: "What this mission helps you learn.",
  difficulty: "Beginner",
  time: "30 minutes",
  tools: "GPT, Codex",
  xp: 50,
  skill: "Skill unlocked",
  skillArea: "Prompting",
  deliverable: "Final file or result.",
  steps: ["Step one", "Step two"],
  askGpt: "Prompt to ask GPT.",
  askCodex: "Prompt to ask Codex.",
  checklist: ["Thing to finish"],
  reflection: ["Question to answer after finishing"]
}
```

Use one of these `skillArea` values so the skill tree updates correctly:

- `Prompting`
- `Codex`
- `Automation`
- `Agents`
- `Business Workflows`
- `Evaluation & Ethics`

Boss battles live in the `bosses` array in the same file.
