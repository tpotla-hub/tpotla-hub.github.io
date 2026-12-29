# Tanmai Potla: portfolio

React, Vite, TypeScript, Tailwind and Motion.

Live at https://tpotla-hub.github.io

## How to update my site

**Add a project**

1. In `src/content/projects`, copy `_template.ts` and rename the copy, for example `my-project.ts`.
2. Fill it in. A `Code` link puts it in the first group, and `order` sets its place there. Delete any optional line you don't need.

**Replace my resume**

1. Delete the old PDF in `src/content/resume` and put the new one there. Keep only one.
2. Make sure it has no phone number, address or anything else you don't want to be public.

**Publish the change**

1. Look at it first: run `npm run dev` and open the address it prints.
2. Run `npm run build`. If it shows an error, fix that before going on.
3. Send it to GitHub:

   ```sh
   git add .
   git status    # check that only the files you expect are listed
   git commit -m "Add my new project"
   git push
   ```

4. GitHub builds and publishes the site by itself, usually within a few minutes. Follow it in the repository's **Actions** tab. A green tick means it is live. If it fails, the old version stays up.

## Run it

Needs Node 20.19 or newer.

```sh
npm install     # first time only
npm run dev     # open the address it prints
npm run build   # checks everything and writes the finished site to dist/
```

If your terminal says `npm: command not found`, Node 20 from Homebrew is installed but not switched on. Run this once, then open a new terminal:

```sh
echo 'export PATH="/opt/homebrew/opt/node@20/bin:$PATH"' >> ~/.zshrc
```

## Update the content

All the words live in `src/content`. You never need to touch the design files.

| To change | Do this |
| --- | --- |
| Name, roles, headline, location, email, LinkedIn, GitHub | Edit `src/content/profile.ts` |
| About me, education, certifications | Edit `src/content/about.ts` |
| Photo | See [Photo](#photo) below |
| Resume | Put one PDF in `src/content/resume/`. Replace it to update it. |
| Projects | One file per project in `src/content/projects/` |
| Experience | One file per job in `src/content/experience/` |
| Skills | One file per group in `src/content/skills/` |
| Hacker game on Home: wording and rounds | Edit `src/content/game.ts` |
| Menu names | Edit `src/content/sections.ts` |
| Page title and description | Edit `index.html` |

**To add a project, job or skill group:** copy `_template.ts` in that folder, give the copy a new name, and fill it in. It appears on the page by itself.

**To remove one:** delete its file.

**To reorder jobs or skill groups:** change the `order` number. Lower comes first.

Files whose names start with `_` are ignored, so you can also use that to hide a draft.

### Projects

Every project gets the same card.

The page puts them in order by itself, and every filter uses the same order:

1. Projects with a code link come first.
2. Projects without one come after them.

A code link is one labelled `Code` in `links`. A demo link alone doesn't count. When you add a code link to a project, it moves up to the first group by itself.

**To move a project inside its group:** change `order` in its file. Lower comes first.

- To put a project between 2 and 3, you can give it `2.5`. There is no need to renumber the rest.
- If two projects in a group share a number, they are sorted by file name.

What each line does:

- `tags` decide which filters show it: `AI`, `Full-stack` or `Software`. The first one also sets the color of its card.
- `summary` is one short sentence. Up to about 100 characters keeps the cards the same height.
- `links`, `problem`, `built` and `results` are optional. Leave one out and the page leaves it out too.
- `problem`, `built` and `results` appear when the card is opened. A project with none of them has no Details button.
- The file name becomes the project's link, so `cerberus.ts` is at `#cerberus`. Don't name a file after a menu section.

### Skills

A skill is underlined and clickable when at least one project or job uses it. The page works that out from:

- `builtWith` and `skills` in the project files
- `tools` and `skills` in the experience files. `tools` are the small tags under a job. Use `skills` for anything not shown there.

The spelling must match the name in `src/content/skills` exactly. A skill that nothing uses still shows, as plain text. Put those last in their group. When you use one in a project, add its name to that project's file and it becomes clickable.

### The hacker game

It has 3 steps: find the hacker among 3 logins, see a wall of activity too big to check, then watch Cerberus sort it.

`src/content/game.ts` holds all the wording, the figures and the rounds.

- The figures come from the Cerberus test results. If those change, update `windows`, `cut` and every sentence that repeats them.
- 196,769 counts hour-long windows of user activity. Don't call them logins.
- "Start again" moves to the next round of logins.

To add a round, copy one and change it:

- Keep 3 logins, and put `attack` on exactly 1 of them. Its text is the one-sentence explanation.
- Make the attack obvious from reading it: a new computer, many wrong passwords and an odd hour.
- Put the attack in a different place than in the rounds before and after it.

### Photo

The site uses the small copies in `src/content/photo`. They have no hidden data, such as where the photo was taken. The original, `my-photo.jpg` in the project folder, stays on your computer: Git ignores it.

To replace the photo:

1. Save the new one over `my-photo.jpg`. iPhone photos work as they are.
2. In `scripts/photo.mjs`, set `turn` and `crop`. For a photo that is already upright and cropped to 4:5, use `turn = 0`, `center: 0.5`, `top: 0` and `width: 1`.
3. Run `npm run photo`, then `npm run dev` to see it. Adjust the crop and repeat if needed.

This needs a Mac with `cwebp`, which `brew install webp` adds. To show no photo, delete the copies. The alt text is in `src/content/about.ts`.

### Resume

If there is no resume PDF, the Resume button appears only in the local preview, not on the finished site.

## Change the look

### Colors

Every color is at the top of `src/index.css`, in two lists with the same names: light mode first, then dark. To change a color, edit its value in both lists. A color missing from the dark list stays the same in both modes.

Each color has one meaning:

- `accent`: links, the active menu item and the attacks in the Cerberus story. `button` is the Resume button.
- `ai` (wine), `software` (teal), `fullstack` (amber): the three roles. Each has a `-tint`, its pale version.

Where the role colors appear:

| Color | Used for |
| --- | --- |
| All three | Roles line on Home, project tags, selected filter, skill group titles |
| A project's first tag | Line on top of its card, its border on hover, the background of its Details |
| `software-tint` | Background of Experience. Company names and dates use `software`. |
| `fullstack-tint` | Background of About me |
| `ai-tint` | Background of Contact |

The words of the headline shown in wine are `highlight` in `src/content/profile.ts`. `role` in each skills file sets the color of that group.

Keep text easy to read: aim for a contrast of at least 4.5:1 against its background, in both modes. Check a pair at https://webaim.org/resources/contrastchecker

The first visit follows the visitor's device. After they use the sun and moon button, the browser remembers their choice. The button is `src/components/ThemeSwitch.tsx`, and the short script in `index.html` picks the mode before the page appears.

### Everything else

- Fonts: `src/index.css`, just below the colors
- Hacker game: `src/components/Game.tsx`, and `src/components/Wall.tsx` for the wall of activity
- Project cards: `src/components/ProjectCard.tsx`
- Browser tab icon: `public/icon.svg`, with `public/apple-touch-icon.png` for phones
- Preview image for shared links: `public/preview.png`, 1200 by 630 pixels
- The site's address, used by shared links to find the preview image: `siteUrl` in `vite.config.ts`
- How it gets published: `.github/workflows/publish.yml`
