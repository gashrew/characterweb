# CharacterWeb: notes for Claude

Graham's book character mapper, moved off Manus. Read this first in any new chat about it.

## What it is
- Vite + React + TypeScript, runs entirely in the browser. Published to GitHub Pages from gashrew/characterweb (push to `main` deploys). Commit as Graham (gashrew@outlook.com).
- Each book (characters, relationships, family units, groups, notes, timelines, quotes) is saved in the browser's local storage on each device. **Export as JSON / Import JSON** moves books between devices; Graham keeps exported JSON files on his drive. Importing a book that already exists merges it into the copy on that device.
- There's a phone **quick-add view** for adding characters, relationships and groups quickly while reading, with a Map view button; the full map is meant for a larger screen.
- `todo.md` and `ideas.md` are carried over from the Manus version (`todo.md` is the history of completed export and family-tree work).

## Related
- Graham also has a standalone HTML "novel reading aid" for tracking characters; CharacterWeb is the main app.
