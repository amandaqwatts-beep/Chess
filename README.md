# No more hope chess

A chess trainer that runs as its own website. Everything it needs is in this folder, so it works with only one site allowed, and offline after the first visit.

## Put it on GitHub Pages

A computer is easiest, because you have to unzip a file and upload its 18 files. It takes about 10 minutes.

1. **Make a GitHub account** at github.com. You must be at least 13. Your username becomes part of the web address and anyone can see it, so leave your real name out of it.
2. **Unzip** `hope-chess-site.zip`. You should see `index.html` and the other files.
3. On GitHub, choose **+**, then **New repository**. Name it `chess`, set it to **Public** (free accounts need that for Pages), and create it.
4. In the new repository, choose **Add file**, then **Upload files**. If the repository is empty, you may see an "uploading an existing file" link instead.
5. Drag in **all the files inside the folder, not the folder itself**. `index.html` has to be at the top level. Wait for every file to finish, then choose **Commit changes**.
6. Go to **Settings**, then **Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Pick the **main** branch and the **/(root)** folder, then **Save**.
7. Wait up to 10 minutes and reload the Pages screen. It will show your address, which looks like this:

   `https://YOUR-USERNAME.github.io/chess/`

Open it and scroll to the bottom. It should say **Stockfish 10 is running.**

## Allow it on an iPhone

If Screen Time limits websites, whoever has the Screen Time passcode needs to do this part. The only site the trainer needs is:

`YOUR-USERNAME.github.io`

- **For a child in Family Sharing:** on the parent's iPhone, open **Settings > Family**, tap the child's name, then **Apps & Websites**, and add the site to the allowed websites. With Ask to Browse turned on, the child can also just open the site and send a request.
- **On the iPhone itself, or on older iOS versions:** open **Settings > Screen Time > Content & Privacy Restrictions > App Store, Media, Web, & Games > Web Content**, and add the site to the allowed list.

Apple moves these menus around between versions, so the names may be a little different.

## Add it to the Home Screen

1. Open the address in Safari.
2. Tap the **Share** button, then **Add to Home Screen**.
3. From then on, open it from the icon. It fills the screen like an app and works offline.

Do this **before** you start training. The icon and Safari can keep separate records, and Safari may delete a site's data if you don't visit for a while.

## Bring your record over

1. In the old trainer, open **Today** and tap **Copy my backup code**.
2. Open the new one **from its Home Screen icon**, paste the code in **Today**, and tap **Restore from this code** twice.

Make a new backup code now and then. The code has your chess record in it, including your username in games, but never your Lichess sign-in.

## Lichess and Chess.com (optional)

The trainer works without these. They add live extras, and each needs its own site allowed:

| Extra | Site to allow | Sign-in |
| --- | --- | --- |
| Get your games from Lichess, new puzzles | `lichess.org` | No |
| What people at your level play, and real openings from the computer | `lichess.org` and `explorer.lichess.org` | Yes, a free Lichess account |
| Get your games from Chess.com | `api.chess.com` | No |

**Allowing lichess.org opens all of Lichess**, including games against strangers, chat and forums. If the point is to allow only the trainer, skip it. You can still add games by pasting them or choosing a .pgn file.

**Test connections** in the Today tab shows which ones this device can reach.

If signing in from the Home Screen icon doesn't come back properly, use **Use a token instead**. Make the token on Lichess with every permission left off. Treat it like a password, and never put it in these files.

## Update it later

Upload the new files over the old ones the same way (steps 4 and 5), and wait a few minutes. Then open the trainer, close it fully, and open it again. Your record is kept, because it lives on your device and not on GitHub.

## If something goes wrong

- **404 page:** wait 10 minutes. Then check that `index.html` is at the top level of the repository and not inside a folder, and that the address ends in `/chess/`.
- **"The small built-in engine is running":** check that `stockfish.js`, `stockfish.wasm.js` and `stockfish.wasm` all uploaded.
- **"The puzzles did not load":** check that `puzzles.csv`, `safe.csv` and `openings.csv` uploaded.
- **Still showing the old version:** close it fully and open it again.

The site is public, so anyone with the address can use it. They can't see your record.

Other people's work used here is listed in `LICENSES.txt`.
