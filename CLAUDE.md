# Flip 7 Scorekeeper

## Git workflow

Commit and push all changes directly to `main`. Don't use feature branches or open pull requests unless asked.

## Project

- The whole app is one file, `index.html`: inline CSS and JavaScript, with no build step or dependencies.
- Game state is saved in `localStorage` under the key `flip7-score-pad.v1`.
- Colors are CSS variables on `:root`. Any new color needs a light value plus dark values in both the `prefers-color-scheme: dark` block and the `[data-theme="dark"]` block.
- It's a phone-first layout, so check changes at about 390px wide in both light and dark mode.
