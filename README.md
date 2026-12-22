# Kabindra Karki portfolio

Personal portfolio site, live at https://kabindraa17.github.io.

Plain HTML, CSS and JavaScript modules. No framework and no build step: what's in this folder is what GitHub Pages serves.

## Run it locally

ES modules don't load from `file://`, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

```
index.html                 Page structure and fixed text
assets/
  img/favicon.svg
  css/
    base.css               Colours, type, layout helpers, buttons, scroll reveal
    header.css             Sticky header, menu, back-to-top, toast, footer
    hero.css               Hero, phone and tablet drawing, hills, tool strip
    experience.css         Job cards, "What I build", payment gateways
    projects.css           Filters, project cards and their drawings, details dialog
    sections.css           Skills and About
    contact.css            Contact band and form
    motion.css             Keyframes; everything off for reduced motion
  js/
    main.js                Entry point: starts each part of the page
    utils.js               Shared helpers
    data/                  Content only. Edit these to change what the site says.
      projects.js          Work grid
      experience.js        Capabilities and payment gateways
      skills.js            Skills and where each was used
      site.js              Contact email, typing roles, tool strip
    ui/                    One module per part of the page
      hero.js  nav.js  experience.js  projects.js  art.js
      dialog.js  skills.js  contact.js  toast.js  reveal.js
```

## Common edits

- **Add a project:** add an entry to `assets/js/data/projects.js`. `kind` picks its filter chip and `art` picks the card drawing from `ui/art.js`.
- **Add a skill:** add `[name, [ids]]` to a group in `data/skills.js`. Ids are project ids, or `zum` / `ios` for experience.
- **Change the contact email:** `data/site.js` and the address in the Contact section of `index.html`. A new address needs a one-time activation through FormSubmit.

## Deploy

Push to `main`. GitHub Pages rebuilds in about a minute.
