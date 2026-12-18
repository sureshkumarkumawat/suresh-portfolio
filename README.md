# Suresh Kumar Kumawat — Portfolio

This is the static source code of the approved portfolio. It is ready to preview on a MacBook and deploy with GitHub Pages. It uses HTML, CSS and JavaScript with local assets, so Node.js, npm, database services and API keys are not required.

## Files
- `index.html`: content, project details, architecture and evaluation
- `style.css`: responsive layout and visual design
- `script.js`: navigation and email copy interaction
- `assets/`: portrait, project illustrations, favicon, local Inter fonts and CV PDF
- `.nojekyll`: serves static files directly on GitHub Pages

Inter fonts are distributed under their included SIL Open Font License, `assets/Inter-OFL.txt`.

## Preview on macOS

After extracting the ZIP into Downloads, open Terminal:

```bash
cd ~/Downloads/Suresh_Portfolio_Source
python3 -m http.server 5500
```

Type http://localhost:5500/ directly into your browser. This address is only for local testing; recruiters cannot open it. Press Ctrl+C in Terminal to stop the server. You may also open the folder in VS Code.

## Update your existing GitHub portfolio safely

Your existing public repository is `sureshkumarkumawat/suresh-portfolio`, with default branch `main`.

Create a fresh clone in Documents (or choose any convenient folder). If the target directory already exists, choose another name or use your existing clean clone.

```bash
cd ~/Documents
git clone https://github.com/sureshkumarkumawat/suresh-portfolio.git suresh-portfolio-live
cd suresh-portfolio-live
git status
git branch backup-before-new-portfolio
```

Copy the website files into the root of your clone. This replaces the entry page, stylesheet and script, while retaining the existing repository history and older files.

```bash
cp ~/Downloads/Suresh_Portfolio_Source/index.html .
cp ~/Downloads/Suresh_Portfolio_Source/style.css .
cp ~/Downloads/Suresh_Portfolio_Source/script.js .
cp -R ~/Downloads/Suresh_Portfolio_Source/assets .
cp ~/Downloads/Suresh_Portfolio_Source/.nojekyll .
```

Preview this clone with `python3 -m http.server 5500` and review what changed with `git status` and `git diff --stat`. Stop the local server with Ctrl+C.

When satisfied, commit and push:

```bash
git add index.html style.css script.js assets .nojekyll
git commit -m "Update professional portfolio"
git push origin main
```

If GitHub requests authentication, use your normal GitHub authentication method, such as GitHub CLI or a securely stored personal access token. Never put tokens or credentials in the website files.

## Publish with GitHub Pages

1. Open your repository on GitHub.
2. Select **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/(root)`.
5. Select **Save**, wait for the deployment, and open the URL GitHub Pages displays.

For this repository the standard project URL is expected to be https://sureshkumarkumawat.github.io/suresh-portfolio/. Confirm the actual URL under Settings > Pages, then share that URL with recruiters. Do not share localhost or a link containing tracking parameters. The deployable files must be at the repository root, not nested inside the ZIP folder.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Before sharing with recruiters
- Test the website in a private/incognito browser window, including images, project workflows, CV download and profile links.
- Check the downloadable CV and confirm you are comfortable with its public contact information.
- The included latest one-page CV now points to the expected GitHub Pages address. Once your site is published, test that hyperlink; if you use a custom domain, change the CV hyperlink to that address. You may use the PDF in assets as your standalone application CV.
- The Agentic AI Teaching Assistant repository is private in the approved portfolio. The site uses an email access request rather than exposing the private source. Review it for confidential data before making it publicly accessible.
- The Dashcam link is the verified team repository; the project imagery is illustrative, not a claim that the images are actual software screenshots.

No GitHub repository was changed by preparing this ZIP.
