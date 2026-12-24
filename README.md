# LYLESTYL

The website for Deon Lyle, professional basketball player.

It is a plain static site. There is nothing to install or build: `index.html` is the whole site, and it runs on any web host.

## Put it online

Upload the contents of this folder to the top level of the repository, so that `index.html` is not inside another folder.

**Cloudflare Pages** (works with a private repository)

1. In Cloudflare, create a Pages project and connect this repository.
2. Leave the build command empty. Set the output folder to `/`.
3. Add the domain under Custom domains.

**GitHub Pages** (the free plan needs a public repository)

1. In the repository, open Settings, then Pages.
2. Deploy from the `main` branch, folder `/ (root)`.
3. Enter the domain under Custom domain, then turn on Enforce HTTPS.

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
- `THIRD-PARTY-LICENSES.txt`: licenses for the fonts, map data and globe libraries

Photos, artwork and logos belong to their owners and are not covered by those licenses.
