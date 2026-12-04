# Updating your site

Your site is plain HTML, CSS, and JavaScript. There is nothing to install or build. Every time you save a change to the repository on GitHub, the live site at **https://kahartig.github.io** updates within a minute or two.

## What lives where

| File or folder | What it controls |
|---|---|
| `index.html` | Home page: tagline, buttons, Bio, Research summary |
| `research.html` | Research page: the intro paragraph at the top (projects come from the data file) |
| `news.html` | News & Events page (items come from the data file) |
| `assets/js/data.js` | **Research projects, publications, and news items.** The file you will edit most. |
| `assets/css/style.css` | Fonts and colors (top of the file), plus all layout |
| `images/` | Your photos and figures |
| `Kara_Hartig_CV.pdf` | Your CV. The CV buttons link to this file. |
| `.nojekyll` | Tells GitHub to publish the files exactly as they are. Leave it alone. |

## Two ways to edit

**On the GitHub website (easiest for small changes).**
1. Go to your repository, click the file, then click the pencil icon (Edit).
2. Make your change and click **Commit changes**.
3. Wait a minute or two, then refresh your site (Ctrl/Cmd + Shift + R to bypass cached copies).

**On your computer (best for several changes, or to preview first).**
1. Edit the files in any text editor.
2. To preview: open a terminal in the site folder, run `python3 -m http.server 8000`, and visit http://localhost:8000. Stop it with Ctrl+C.
3. Publish with GitHub Desktop (commit, then Push), or in a terminal:
   ```
   git add -A
   git commit -m "Describe your change"
   git push
   ```

Every edit to `data.js` needs to keep the punctuation intact: quote marks around text, a comma after each item except the last one in a list, and matching brackets. If the site shows an empty Research or News page after an edit, the cause is almost always a missing comma or quote. On your own computer, press F12 in the browser and look at the Console tab, which names the line with the problem.

## Common tasks

### Add a paper to an existing project

Open `assets/js/data.js`, find the project, and add an entry inside its `publications: [ ... ]` list. Put a comma between entries.

```js
{
  authors: "K. Hartig, A. Author, & B. Author",
  title: "Title of the paper",
  venue: "Journal Name",
  year: 2027,
  url: "https://doi.org/10.xxxx/xxxxx"
},
```

Your name is shown in bold automatically as long as it is written exactly as `K. Hartig`. The title becomes a link to the `url`. If a project has no papers yet, leave `publications: []` and the page shows "Publication in preparation."

### Add a new research project

Copy a whole project block (from `{` with `title:` down to the matching `},`) and paste it where you want it to appear. Projects are shown in the order they are listed. Change the text.

### Add or change a figure for a project

1. Put the image in the `images/` folder. JPEG, around 1,600 pixels wide and under 300 KB, works well.
2. Add this line to the project, after `description`:
   ```js
   image: { src: "images/your_file.jpg", alt: "One sentence describing what the image shows." },
   ```
   Delete the line to remove the figure.

### Add a news item

In `data.js`, find the current year inside `news: [ ... ]` and add an item at the **top** of that year's `items` list:

```js
{
  type: "Talk",
  date: "Mar 2027",
  title: "Title of the talk",
  where: "Venue or location"
},
```

`type` can be any short label (Talk, Outreach, Field Work, Service, Award, Paper, and so on).

**To highlight an item**, add one line, `highlight: true,`, anywhere inside that item's braces (put a comma after the line above it if it doesn't already end in one). The type label then appears filled in with the accent color, like the CV button on the home page:

```js
{
  type: "Talk",
  highlight: true,
  date: "Mar 2027",
  title: "Title of the talk",
  where: "Venue or location"
},
```

To remove the highlight, delete that line (or change `true` to `false`). You can highlight as many items as you like, but it stands out most when only a few are filled in. If you later turn on the home page news feed, highlights show there too. To change the highlight color, edit `.news-type.is-highlight` in `assets/css/style.css`; by default it uses the same `--accent` color as the CV button.

### Add a new year to the News page

Copy this block and paste it just under `news: [`, above the most recent year:

```js
{
  year: 2027,
  items: [
    { type: "Talk", date: "Jan 2027", title: "Title", where: "Venue" }
  ]
},
```

To add older years, paste a block at the end of the list (after the last year's closing `}`, with a comma between blocks).

### Show recent news on the home page

Open `index.html` and find the comment titled **LATEST NEWS ON THE HOME PAGE**. Delete the line that holds only `<!--` and the line further down that holds only `-->`, so the `<section>` between them is no longer commented out. The newest three items appear automatically. Change `data-count="3"` to show more or fewer.

### Update your CV

Replace `Kara_Hartig_CV.pdf` with your new PDF, using the same file name. On GitHub: open the repository, click **Add file > Upload files**, drag in the new PDF, and commit. Uploading a file with the same name replaces the old one.

### Change your photo

Save the new image as `images/Hartig_headshot.jpg` (replacing the old one), or add it under a new name and change the `src` in `index.html`. Square or slightly tall photos work best. The browser crops to fit, focused near the top of the image, so check how your face is framed. If it needs shifting, change `object-position: 50% 28%;` in `style.css` (the second number is how far down the crop starts).

### Edit the Bio, tagline, links, or Research text

These live directly in `index.html` (and the Research page intro in `research.html`). Edit the text between the HTML tags and leave the tags themselves alone.

### Change fonts or colors

The top of `assets/css/style.css` (the block marked `:root`) holds every color and font as named values. Change the hex codes there and the whole site follows. The block under `@media (prefers-color-scheme: dark)` holds the dark-mode versions, used automatically when a visitor's device is set to dark mode. To change fonts, pick them on https://fonts.google.com, replace the `<link href="https://fonts.googleapis.com/css2?...">` line in the `<head>` of all three pages, and update the `--font-heading` and `--font-body` lines.

## First-time setup: replacing the old academicpages site

Do this once. It keeps a backup of the old site so nothing is lost.

1. Unzip the new site into a folder on your computer.
2. Clone your repository and back up the old version:
   ```
   git clone https://github.com/kahartig/kahartig.github.io
   cd kahartig.github.io
   git checkout -b academicpages-backup
   git push -u origin academicpages-backup
   git checkout main
   ```
   (If your default branch is called `master`, use that instead of `main`.)
3. Remove the old files and copy in the new ones:
   ```
   git rm -r -q .
   ```
   Then copy everything from the unzipped folder into this folder, **including the hidden `.nojekyll` file**. (On a Mac, press Cmd+Shift+. in Finder to show hidden files. On Windows, tick "Hidden items" in File Explorer's View menu.)
4. Publish:
   ```
   git add -A
   git commit -m "Replace academicpages with new site"
   git push
   ```
5. On GitHub, open your **repository** (not your account menu) at https://github.com/kahartig/kahartig.github.io, click its **Settings** tab, then click **Pages** in the left sidebar under "Code and automation". Under **Build and deployment**, set **Source** to **Deploy from a branch**, with branch `main` and folder `/ (root)`, and click **Save**. (The "Pages" page under your account settings is a different page about verified domains; you don't need it.)
6. Visit https://kahartig.github.io after a minute or two.

Old academicpages addresses (for example, `/publications/`) will no longer exist. If other websites link to them, those links will show a "page not found" error. Your CV link, `https://kahartig.github.io/Kara_Hartig_CV.pdf`, will keep working with the new file.

## Notes

- Fonts are loaded from Google Fonts. If you ever want the site to work with no third-party requests, download the font files and host them in the repository; the site falls back to Georgia and system sans-serif fonts in the meantime.
- Research and News pages are built in the visitor's browser from `data.js`, so they need JavaScript turned on. Almost every visitor has it on.
- The email link is a plain `mailto:` link. That is simple, but address-harvesting bots can read it. If you start getting spam, ask for an obfuscated version.
