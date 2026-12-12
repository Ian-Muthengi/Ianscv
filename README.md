# Ian Muthengi — Web CV & Business Card

All the content lives in **cv.csv**. Edit that one file and both the CV (index.html) and the business card (card.html) update.

## Files
| File | What it is |
|---|---|
| `cv.csv` | All your CV data. The only file you normally edit |
| `index.html`, `style.css`, `app.js` | The animated CV page |
| `card.html` | The flip business card (uses the same cv.csv) |
| (PDF) | Re-export it whenever you change the CV so the Download button stays current |
| `data.js` | Shared code that reads cv.csv |
| `photo.jpg` | Your photo |
| `Ian_Muthengi_CV.pdf` | Printable PDF version, linked from the CV's "PDF version" button |

## Put it online (GitHub Pages, free)
1. On GitHub create a new **public** repository, e.g. `cv`.
2. Click **Add file → Upload files**, drag in everything from this folder, and commit.
3. Go to **Settings → Pages**. Under *Branch* choose `main` and `/ (root)`, then click **Save**.
4. After about a minute your links are:
   - CV: `https://ian-muthengi.github.io/cv/`
   - Business card: `https://ian-muthengi.github.io/cv/card.html`

## How to update cv.csv
Open it in Excel or any text editor. Each row has these columns:

`section, title, subtitle, date, details, achievements, tags, link`

- **section** says where the row appears: profile, focus, contact, highlight, experience, project, skill, stack, industry, education, certification, award, language, interest, referee.
- **details**: bullet points, separated with ` | ` (space, pipe, space). For experience these are the responsibilities; for skill rows they are the skill chips.
- **achievements**: experience only. Selected achievements, separated with ` | `. They show with gold stars.
- **profile,summary**: the About text. Separate paragraphs with ` | `. The first paragraph also appears in the hero.
- **tags**: experience "key platforms", also separated with ` | `. For contact rows it picks the icon: phone, email, linkedin, web, pin.
- **Order**: rows show in the order they appear in the file. Move a row up to show it first.
- **Add a new job**: copy an `experience` row, then change its title, company, dates and bullets.
- **Hide something**: delete the row.
- **profile,cvlink**: leave blank on GitHub. The card's QR code then points to your CV automatically.
- **profile,pdf**: the PDF file name. Leave blank to hide the button.

If you save from Excel, choose **CSV UTF-8** so characters like ’ and – stay correct.

## Testing on your computer
Double-clicking index.html won't load the CSV, because browsers block that. In this folder, run
`python -m http.server` and open http://localhost:8000.
