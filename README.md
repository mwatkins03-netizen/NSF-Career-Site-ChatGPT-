# AI-Aware NSF CAREER Workshop Site

A self-contained static workshop site for University of Mississippi NSF CAREER applicants. It includes:

- A 2.5-hour workshop agenda
- Current NSF/AI/funding climate framing
- Deep-dive grant-writing activities
- Microsoft Copilot prompt library
- Reflection scratchpad with local browser saving
- Broader impacts builder
- CAREER-focused before/after exemplars

## Hosting on GitHub Pages

1. Create a new GitHub repository, for example `nsf-career-ai-workshop`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save. GitHub will publish the site at the Pages URL shown in settings.

## Local preview

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

The site is intentionally build-free: no Node, no package install, and no external CSS or JavaScript dependencies.
