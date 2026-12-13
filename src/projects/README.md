# Projects

One folder per project. The site reads these folders by itself: no code changes.

```
src/projects/
  my-new-project/            folder name = the web address (/project?id=my-new-project)
    project.json             the details (copy it from _template)
    cover.webp               card on Home and Projects, first slide on the project page
    hero.webp                large image at the top of the project page
    gallery/                 "Project Gallery" on the project page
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
| `category` | `residential`, `commercial` or `restoration` |
| `order` | lower numbers are listed first. The first project has 10, the next 20, and so on |
| `title` | required |
| `description`, `whatWeDid` | required, a paragraph each |
| `location`, `year`, `client`, `area`, `status`, `services` | plain text; left off the page when blank |
| `materials` | a list; the first three also show as "Key Features" |
| `technicalSpecs` | name and value pairs, e.g. `Structure`, `Glazing`, `Completion`, `Sustainability` |
| `approach`, `plotSize`, `floors`, `budgetRange`, `teamSize` | optional; shown only if filled in |

## Photos

- `.webp`, `.jpg` or `.png`. Keep each under about 500 KB, around 2000 px wide.
- A project's own `plans/` are shown whole and in colour; other photos are cropped to
  fill the frame and turn from black and white to colour on hover.
- The number at the start sets the order, the rest is the caption:
  `01-front-elevation.webp` shows as "Front Elevation".
- To keep a caption exactly as written, use spaces: `02-Interior Fit-Out.webp`.

## _sample

Stand-in photos shared by the demo projects (`"samplePhotos": true`). Do not set that
on a real project. When the demo projects are gone, delete `_sample` too.
