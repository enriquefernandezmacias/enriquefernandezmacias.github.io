# How to update the website

Everything can be edited directly on GitHub: open the file, click the pencil icon, make the change, and click **Commit changes**. The site updates within a minute or two.

This file is not shown on the website.

## Where things live

| To change… | Edit this file |
|---|---|
| Publications (all pages that list them) | `_data/publications.yml` |
| "What's new" on the homepage | `_data/news.yml` |
| Talks and podcasts | `_data/talks.yml` |
| Columns and commentary | `_data/columns.yml` |
| Page text (bio, research themes, datasets) | `index.html`, `research.html`, `data-tools.html`, `about.html`, `media.html` |
| Menu, footer, Google Analytics | `_layouts/default.html` |
| Colours and layout | `style.css` |
| Photo, book cover | `photo.jpg`, `cover.jpg` (upload a new file with the same name) |

## Adding a publication

Open `_data/publications.yml`, copy an existing entry, paste it near the top (the list runs newest first) and edit it:

```yaml
- year: 2027
  type: journal
  themes: [platformisation]
  citation: "With Coauthor, A. (2027). [Title of the paper](https://doi.org/...). *Journal Name*, 12(3), 45-67."
```

- **type**: `book`, `journal`, `chapter`, `report` or `other`
- **themes**: one or more of `automation`, `digitisation`, `platformisation`, `structure`, `quality`, `inequality`, `other`
- **citation**: put *italics* between asterisks and links as `[text](link)`. Keep the whole citation inside the double quotes. If the citation itself contains a double quote, write it as `\"`.
- Optional: add `key_for: [platformisation]` to also show it under "Key work" for that theme on the Research page.

The publication then appears on the Publications page, in the theme filter and in the counts on the Research page.

## Adding a news item, talk or column

Copy an entry at the top of `_data/news.yml`, `_data/talks.yml` or `_data/columns.yml` and edit it. Each file starts with a short note on the fields.

## Google Analytics and Search Console

The Google Analytics tag in `_layouts/default.html` (the `gtag.js` lines in the `<head>`) also proves to Google Search Console that the site is yours. Don't remove it, or Search Console loses access.

## If something goes wrong

- Indentation matters in the `.yml` files: keep the same spacing as the entries around it.
- If a change has a mistake, GitHub keeps the previous version of the site online, and the commit shows a red ✗ on the repository's main page. Fix the file (or undo the commit) and it goes live again.

## The previous design

The old design (with all content up to 1 December 2026) is kept in the `old-design` branch of this repository. To go back to it, open the pull request that introduced the redesign and click **Revert**, or ask Claude to restore it.
