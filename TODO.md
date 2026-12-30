# ha-scheduled-scenes TODO

GENERATED from `tasks/*.md` frontmatter by the shared `todo-status.mjs` — **do not
edit by hand**; run `make todo` (`--write`). `make todo-check` (pre-commit / CI)
regenerates and diffs, failing on any drift or a missing/invalid field.

Each active task file (`tasks/<N>-*.md`, excluding `tasks/done/`) supplies the
dashboard fields: **Priority** (urgent/high/medium/low), **Category** (the
section), **Summary** (the blurb after the em-dash), and **Host**. **Size** is
derived from **Complexity** (small→S, medium→M, large→L); **Status** and **Mode**
are read straight from the file. Entries are grouped by Category (fixed order from
`.todo-config.json`) and sorted by priority (urgent→low), then task number. A
`deferred` task shows its **Revisit** date; completed tasks leave this board for
`tasks/done/`.

---

## Features

- [ ] **#15 multi curve brightness editor** — Allow viewing and editing multiple
  room brightness distribution curves simultaneously with toggle visibility
  selector `tasks/15-feature-multi-curve-brightness-editor.md`
  **Status:** pending | **Priority:** medium | **Size:** M | **Mode:** auto | **Host:** all

## Bug fixes

- [ ] **#20 fix Studio Home Assistant connection** — Connect the sidebar Studio
  to Home Assistant and reserve demo data and mode for standalone use
  `tasks/20-bugfix-studio-home-assistant-connection.md`
  **Status:** in-progress | **Priority:** high | **Size:** M | **Mode:** auto | **Host:** all
