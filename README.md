# LYLESTYL

The website for Deon Lyle, professional basketball player.

It is a plain static site. There is nothing to install or build: `index.html` is the whole site, and it runs on any web host.

## Put it online

Upload the contents of this folder to the top level of the repository, so that `index.html` is not inside another folder.

**Railway** (how this site is hosted)

1. The Railway service is connected to this repository. Every change to `main` goes online by itself.
2. The domain is added in the service's Settings, under Networking. Railway shows two DNS records to add where the domain is managed.

## Update the site

Everything that changes often is in `site.js`.

| To change | Edit |
| --- | --- |
| Next game, scores | `games` |
| Date shown beside the schedule | `updated`, in `gamesSource` |
| Current team | `team` and `player` |
| The Latest | `latest`, then `posts` |
| Career stops and globe markers | `journey` |
| Awards | `credentials` |
| Photo strip, travel photos, artwork | `photos`, `travel`, `art` |

### Add a game

Times are in UTC. Saudi Arabia is 3 hours ahead, so 5:30 PM there is `14:30`.

```js
{ tip: "2026-12-25T14:30:00Z", home: "Al Salam", away: "Al Qadsiah", venue: "Prince Nayef Sports City, Qatif", result: null },
```

### Add the score

Replace `null` with the home score, then the away score. The page puts Deon's team first and underlines it.

```js
result: [80, 95]
```

## Files

- `index.html`: page layout, styles and behavior
- `site.js`: words, games, photos and links
- `globe.js`, `world.json`: the interactive globe
- `share.jpg`: the picture shown when the link is texted or posted
- `THIRD-PARTY-LICENSES.txt`: licenses for the fonts, map data and globe libraries

Photos, artwork and logos belong to their owners and are not covered by those licenses.

## Deon Dash (the mini-game)

- `deon-dash.js` is the whole game. The artwork is `dash-hometown.png`, `dash-campus.png`, `dash-overseas.png`, `dash-cosmic.png`, `dash-deon.png` and `dash-things.png`, and the pixel lettering is `dash-pixel.woff2`.
- The four stages change every 500 points.
- It sits on the homepage between Side Quests and Contact. The Gaming tile in Side Quests links to it.
- It saves only the best score and the sound setting, on the player's own device.
- To change the game-over messages, edit the `LINES` list near the top of `deon-dash.js`.
- To remove the game, delete the `deon-dash` section and the last script line in `index.html`.

## Mini Deon

- The small animated Deon beside "Professional Basketball Player" is `mini-deon.js` with the artwork `mini-deon.png`. Clicking him goes to the game.
- To change what he says, edit the `SAY` list near the top of `mini-deon.js`.
- To remove him, delete the button with `id="mini"` in `index.html`.

## The big-game feature under the banner

- In `site.js`, add a `story` line (title and text) to a finished game. The newest game with a story and a result appears under the banner.
- To hide it, delete that `story` line.

## The Latest (live Instagram)

- The section shows Instagram's own embed of Deon's public profile, so new posts appear without any change to the site. It needs no login, key or paid service.
- It works only while the profile is public and Instagram's setting to allow embeds is on.
- If Instagram does not load within 12 seconds, the saved `posts` in `site.js` are shown. To always show the saved posts, set `mode` to `"site"`.
