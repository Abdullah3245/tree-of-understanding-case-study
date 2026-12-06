# Tree of Understanding: case study

A portfolio case study of **Tree of Understanding**, a study app that organizes course files around the ideas they cover. It was a team project for an HCI course in Fall 2026. I led the user research and the front-end build that turned our hi-fi prototype into a working app.

- **Read the case study:** https://abdullah3245.github.io/tree-of-understanding-case-study/
- **The app's code:** https://github.com/Abdullah3245/Tree_of_understanding

## What's in it

The page follows the project in order. A small map of the process stays beside the text and shows which stage you are reading.

1. **Problem:** why folders don't fit course material that belongs to more than one idea, and which parts of the project were mine.
2. **User research:** the two interviews I ran, four findings with the quotes behind them, and both transcripts in full. Participants are anonymised as P1 and P2.
3. **Lo-fi prototype:** a clickable version of the core task.
4. **Hi-fi prototype:** one student's task, step by step, and the design system.
5. **Working app:** the prototype and the app side by side, a recorded walkthrough, what the app had to do for real, dark mode, and the requirement checks.
6. **Reflection:** three things I learned.

## Run it locally

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

The dev server opens on http://localhost:5310.

```bash
npm run build
npm run preview
```

`build` type-checks the code and writes the site to `dist/`. `preview` serves that build on http://localhost:4310.

## Publish to GitHub Pages

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch. In the repository's Pages settings, set the source to that branch. The build uses relative paths, so it works under any repository name.

## Motion

Smooth scrolling uses [Lenis](https://github.com/darkroomengineering/lenis) and most animation uses [Motion](https://motion.dev). The hero title and lede use two [React Bits Pro](https://pro.reactbits.dev) components, Staggered Text and Blur Highlight.

React Bits Pro is licensed to one developer, so its source is not in this repository: `src/components/react-bits/` is git-ignored. Without those files, the wrappers in `src/components/rb/` use Motion and CSS versions of the same effects, so a fresh clone builds and runs as it is.

With your own React Bits Pro licence, set `REACTBITS_LICENSE_KEY` in your environment and add `staggered-text` and `blur-highlight` from the `@reactbits-starter` registry in `components.json` with the shadcn CLI. The wrappers pick the files up on the next build.

When the reader's system asks for reduced motion, smooth scrolling is off and everything appears without animation.

## Accessibility

- The process map, the lo-fi prototype, the comparison slider (arrow keys), the video chapters, the transcripts and the image viewer all work with a keyboard.
- The image viewer keeps focus inside while it is open, closes with Escape and returns focus to the image that opened it.
- The walkthrough video is muted, never plays on its own, and has a text description.

## Credits

Tree of Understanding was a team project. The interview participants are anonymised.

I used Claude Code to turn our team's research, Figma prototype and TA-approved requirements into the working app, and this case study was made the same way: I chose what to show and checked it, and Claude Code wrote the site.
