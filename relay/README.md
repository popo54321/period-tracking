# The link between the two phones

A small Cloudflare Worker that passes her log from My Cycle to WATCHOUT!. It goes one way only.

- My Cycle locks the whole log on her phone and leaves it here. The key never comes here, so nobody at Cloudflare can read it.
- WATCHOUT! collects it, saves it and says so. The parcel is then deleted. One that nobody collects is deleted after 30 days.
- A newer parcel replaces the one that is waiting, so there is never more than one.
- What stays: two scrambled passwords, the times of the last parcel sent and collected, and whether the link has ended. That goes 180 days after the last use.
- Her one-time code works once, within an hour.

Put it live: `npx wrangler deploy` in this folder. Tests: `npm test` in the project's main folder.
The address it gets goes into `js/link/relay.js`, in both apps.
