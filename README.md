# Keal's Kitchen

The ordering website for Keal's Kitchen. It is one page (`index.html`) plus photos in `images/`.
Orders go to a Google Sheet through the Apps Script in `Code.gs`; see `SETUP.md` to switch them on.

Hosted on Replit (workspace "Keals Kitchen") as a static deployment at https://kealskitchen.com (also keals-kitchen.replit.app).
To publish a change: push to GitHub, run `sh sync.sh` in the Replit Shell, then click **Republish**.
`sync.sh` pulls from GitHub and pushes Replit's own publish commits back up (needs the `GITHUB_TOKEN` secret in Replit).
