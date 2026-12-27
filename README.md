# Claude's constitution, explained

Ten short parts on version 2 of [Claude's constitution](https://www.anthropic.com/constitution) (Anthropic, 21 December 2026), a page on what changed from version 1, two small interactive pages, and where it came from: the 2022 Constitutional AI paper page by page, the road from sixteen sentences to today, and version 1 on one page.

Live: https://idvorkin-ai-tools.github.io/claude-constitution-field-map/

- Plain HTML, no build. `paper.css`, `nav.js` (the page list behind each page's label) and `widgets/` are the only shared files here; term boxes, comments and page counts come from [the org site](https://github.com/idvorkin-ai-tools/idvorkin-ai-tools.github.io).
- Quote with `<q class="v2">` or `<q class="v1">` (`log` and `news` for Anthropic's changelog and announcement). `python3 tools/check.py` checks every quotation word for word against the source, every anchor against the live page, and every internal link. Run it before pushing.
- `origin/` (the paper, `history.html`, `version-1.html`) and `guide/` came from [constitutional-ai-field-map](https://github.com/idvorkin-ai-tools/constitutional-ai-field-map) in December 2026; its old addresses lead here, so keep the file names and section ids. These pages load `origin/origin.css` after `paper.css`.
- `parts/pNN.html` and `explore/xN-*.html` are redirects from the version 1 explainer, whose pages are kept at the tag [`v1-explainer-2026-01`](https://github.com/idvorkin-ai-tools/claude-constitution-field-map/tree/v1-explainer-2026-01).
