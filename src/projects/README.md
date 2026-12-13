# Projects

One folder per project. The site reads these folders by itself: no code changes.

```
src/projects/
  my-new-project/            folder name = the web address (/project?id=my-new-project)
    project.json             the details (copy it from _template)
    cover.webp               card on Home and Projects, first of the rotating pictures
    hero.webp                large image at the top of the project page
    gallery/                 pictures that rotate beside "What We Did"
    exterior/  interior/     tabs on the Project Pictures page
    plans/     renders/
    site/      construction/
```

## Adding a project

1. Copy `_template`, and name the copy in lowercase with dashes: `orchid-office-park`.
2. Fill in `project.json`.
3. Add `cover` and `hero`, then whichever photo folders you have. Leave out the rest:
   a tab with no photos is not shown.
4. Run `npm test`. It names anything missing or misspelt.

## project.json

| Field | Notes |
|---|---|
| `category` | `residential`, `commercial`, `restoration` or `interior` |
| `order` | lower numbers are listed first. Leave gaps (10, 20, 30) so new ones fit between |
| `title` | required |
| `description`, `whatWeDid` | required, a paragraph each |
| `location`, `year`, `client`, `area`, `status`, `services` | plain text; left off the page when blank |
| `materials` | a list, shown by the "Materials Used" button; the first three also show as "Key Features" |
| `technicalSpecs` | name and value pairs, e.g. `Structure`, `Glazing`, `Completion`, `Sustainability` |
| `approach`, `plotSize`, `floors`, `budgetRange`, `teamSize` | optional; shown only if filled in |

## Photos

- `.webp`, `.jpg` or `.png`.
- Renders, and the `cover`, `hero` and `gallery` pictures made from them: save as `.webp`
  (quality 82) at the original's pixel size. Never scale them down.
- On the Project Pictures page, `plans/` are shown whole and in colour, and `renders/` are
  shown whole. Other photos are cropped to fill the frame. All photos except plans turn
  from black and white to colour on hover.
- The number at the start sets the order, the rest is the caption:
  `01-front-elevation.webp` shows as "Front Elevation".
- To keep a caption exactly as written, use spaces: `02-Interior Fit-Out.webp`.
