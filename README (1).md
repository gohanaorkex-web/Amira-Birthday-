# AMIRA Birthday Site

## Files
- `index.html`: the site (gate, cinematic intro, envelope letter, music player)
- `config.js`: all text, password, colors, and music settings. Edit this file only.
- `music/`: put your `.mp3` files here (optional)

## Edit content
1. Set `password` in `config.js`.
2. Write your letter in `letter`.
3. For music, add an mp3 to the `music/` folder and set `music.src` to `"music/yourfile.mp3"`.

## Publish on GitHub Pages
1. Create a new repository on github.com (for example `amira-birthday`), set to Public.
2. Upload all files (`index.html`, `config.js`, `README.md`, and the `music/` folder) with "Add file > Upload files".
3. Go to Settings > Pages. Under "Build and deployment", set Source to "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. After about a minute the link appears: `https://<your-username>.github.io/amira-birthday/`

## Notes
- Music starts only after she taps the button, because browsers block autoplay.
- Keep the mp3 small (under about 5 MB) so it loads fast on mobile.
- The password is visible in `config.js` to anyone who opens the source. It is a light gate, not real security.

## Admin dashboard
- Open `admin.html` on your site: `https://<username>.github.io/amira-birthday/admin.html`
- Log in with the admin email and password.
- Edit texts, colors, fonts, music settings, and the guest password. The preview on the right updates live.
- Click **تصدير config.js**, then upload the downloaded file to GitHub in place of the old `config.js` (Add file > Upload files, replace existing). Commit and wait about a minute for the site to update.
- Edits stay in the browser you used to edit them until you export. Visitors only see changes after you upload the new `config.js`.
- To add music: upload the mp3 to the `music/` folder on GitHub, then set its path in the dashboard.

## Security note
- The admin password is stored only as a SHA-256 hash in `admin.html`, not in plain text. The login is still a client-side check, so treat it as a light lock, not strong security.
- Anyone can see the admin email in the page source. Use a strong password, and never reuse it elsewhere.
