# Matchwise — Resume Match Analyzer

A lightweight, privacy-friendly resume and job-description keyword comparison tool. Paste plain text into the two fields to see keyword overlap, matched terms, and potential gaps.

## Features

- Clean, responsive interface for desktop and mobile
- Keyword overlap estimate and matched/missing keyword lists
- No account, server, API key, or build step required
- Text is processed locally in your browser; it is not uploaded
- GitHub Pages compatible

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy with GitHub Pages

1. Push the files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## How the score works

The percentage is the number of distinct terms found in both text fields divided by the number of distinct terms extracted from the job description. Common stop words are excluded. This is a simple keyword-overlap estimate, **not** an ATS score, a hiring prediction, or a measure of candidate quality. It does not understand context, seniority, or synonyms comprehensively.

## Privacy

All analysis runs in the browser. The app does not send resume or job-description text to a server. If you host this site publicly, visitors should still avoid entering sensitive personal information on shared devices.

## Contributing

Issues and pull requests are welcome. Keep changes accessible, responsive, dependency-light, and privacy-conscious.

## License

MIT — see [LICENSE](LICENSE).
