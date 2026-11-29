# Free Apps by Lambros

Free web apps that run in the browser, on phone or computer. No install, no account.

**Live site:** https://teiresias777.github.io

## Apps

| App | Version | What it does | Link |
|---|---|---|---|
| Pocket Coach | 1.02 (build 20261128.2144) | Voice coach for strength training: builds a workout from your equipment, counts reps and times rests | [Open](https://teiresias777.github.io/pocket-coach/) · [Help](https://teiresias777.github.io/pocket-coach/help.html) |
| Photography 0→100 | 1.34 (build 20261129.1634) | Free photography course in 100 lessons in seven levels with interactive simulations (Levels 1–3, lessons 1–44, online; Greek version of Levels 1–2, glossary tooltips on bold terms, lesson search; more added level by level) | [Open](https://teiresias777.github.io/photography/) · [Help](https://teiresias777.github.io/photography/help.html) |
| DoF Lab | 1.22 (build 20261129.1520) | Depth-of-field simulator: sharp zone, background blur, focus stacking for any camera and lens | [Open](https://teiresias777.github.io/dof-lab/) · [Help](https://teiresias777.github.io/dof-lab/help.html) |

## Structure

```
index.html            catalog page
pocket-coach/
  index.html          the app (single self-contained file)
  help.html           user guide
dof-lab/
  index.html          the app
  help.html           user guide
photography/
  index.html          course home (all 100 lessons)
  lesson-NN/          one page per lesson
  course.js           shared engine and interactive simulations
  course.css          shared design
  help.html           how to use the course
CHANGELOG.md          release notes for every app
```

Each app is a single HTML file with no build step. GitHub Pages serves the `main` branch as is.

## Copyright

The code of the apps is free to use. All photographs in this repository (for example in `dof-lab/bg/` and `dof-lab/subj/` and `photography/img/`) and the text of the course are © Lambros Kazan, [lambroskazan.com](https://www.lambroskazan.com). All rights reserved: they may not be copied, reused or redistributed without written permission.

## Support

The apps are free. If one helps you, you can [buy me a coffee ☕](https://buymeacoffee.com/lambroskazan).
