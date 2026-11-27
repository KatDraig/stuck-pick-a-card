# Stuck? Pick a Card — PWA setup

## What is included
- 81 built-in strategy cards
- Random card, flip, reject and back controls
- Personal cards stored locally on each device
- Offline support after the first successful visit
- iPhone Home Screen icon and standalone display

## Important privacy and storage note
Personal cards use the browser's localStorage. They stay in that browser on that device and are not sent to a server by this app. They are not synchronised between devices. Clearing Safari website data, removing the app's website data, or switching browsers may delete them.

## Test locally
A service worker will not work reliably by opening index.html directly. Serve the folder over HTTP:

    python3 -m http.server 8000

Then visit http://localhost:8000 on your computer. For an iPhone, deploy to an HTTPS host.

## Deploy with GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. In repository Settings, open Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select the main branch and root folder, then save.
6. Share the HTTPS Pages address GitHub provides.

## Deploy with Netlify Drop
1. Sign in to Netlify.
2. Open Netlify Drop.
3. Drag this whole folder onto the upload area.
4. Share the generated HTTPS address.

## Install on iPhone
1. Open the deployed HTTPS address in Safari.
2. Tap Share.
3. Choose Add to Home Screen. If it is not shown, scroll the actions list or choose Edit Actions.
4. Confirm the name and tap Add.

## Updating the app
Replace the hosted files. If you change assets, bump the CACHE value in sw.js, for example from punk-cards-v1 to punk-cards-v2, so the service worker refreshes its cache.

## Tester checklist
- Does random card selection feel immediate?
- Can the card front and back be read without awkward scrolling?
- Is HELL NO. ANOTHER ONE. clear and useful?
- Can a personal card be added and deleted?
- Does a personal card remain after closing and reopening the app?
- Does the app reopen from the Home Screen?
- After one online visit, does it still open in Airplane Mode?

## Content caution
This is a strategy toolkit, not medical care or a diagnostic tool. Add your university support and crisis links before public release if appropriate.


## Version 2 interface
- Random mode provides Pick a Random Card and Hell No. Another One.
- Browse mode provides Previous, Next and Start at Card 1.
- Personal cards follow the built-in deck in Browse mode.
- My Cards now has explicit Back to Deck buttons.
- The service-worker cache is punk-cards-v2 so hosted and installed copies can update.
