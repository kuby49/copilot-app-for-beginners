# Chapter 04: Book App review

## Skill rules applied

- Use one page-level `h1`, put section headings below it, and put book-title headings below the results heading. Keep the empty state useful: it tells readers to try a different search term, genre, or reading status.
- Give informative images and icons text alternatives. Use empty alt text for decorative images and hide decorative icons from assistive technology. There were no images in the reviewed views. The favorite star is informative, but its label is on a plain `span`, which does not reliably expose an accessible name. The icon was left unchanged because only the heading recommendation was selected.
- Keep the fix small and beginner-readable. Preserve the Vite, React, TypeScript, and Vitest stack, the existing design, and the filtering and statistics behavior. Validate with the existing tests, build, and browser preview.

## Custom agent

`book-app-explainer` explains the sample code and tests to beginners. Its configuration allows only `read` and `search`: it reads relevant code before explaining what it does, how data moves, a concrete example from the book data, and what the tests cover plus one manual check. It may inspect tests but must not edit files, run commands, use external services, or claim tests passed.

## Change made

`src\App.tsx` keeps “Book Collection” at `h1` and the results count at `h2`, and uses `h3` for “No books found.” `src\components\BookCard.tsx` uses `h3` for each book title. `src\styles\app.css` preserves the existing heading sizes and spacing, and `src\tests\filtering.test.tsx` covers heading levels with books shown and with no matches. Filtering, reading statistics, and empty-state copy were unchanged.

## Validation performed

| Command | Observed result |
| --- | --- |
| `npm test -- --run` | The first attempt from the repository root stopped because there was no `test` script there. Rerun from `samples\book-app-web`: five tests passed. |
| `npm run build` | The first attempt from the repository root stopped because there was no `build` script there. Rerun from `samples\book-app-web`: TypeScript and the Vite build passed. |
| `git diff --check` | Passed. |
| `npm run dev -- --host 127.0.0.1 --port 5173` | Started the browser preview from `samples\book-app-web`. The server was later stopped, and port `5173` was confirmed no longer listening. |

In the desktop browser preview, a search with no matches rendered “0 books shown” as `h2` and “No books found” as `h3`, with the existing guidance and zeroed statistics. With **Unread** selected, the rendered headings were one `h1` (“Book Collection”), one `h2` (“5 books shown”), and five book-title `h3`s. The stats matched the cards: 5 total, 0 read, 5 unread, 2 favorites, and a 4.2 average rating. The browser reported the expected heading sizes (24 px for the empty-state heading and 20.8 px for book titles), and the desktop results layout was inspected in a screenshot.

Narrow-viewport and screen-reader checks were not run.
