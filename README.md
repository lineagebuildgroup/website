# lineagebuildgroup.com

Static site for Lineage Build Group LLC (landscaping & hardscaping, Washington). Hosted on GitHub Pages.

- `index.html`: main page. Meta Pixel `1182934560896627` fires PageView, plus Contact on phone-link clicks.
- `thanks.html`: form confirmation page; fires the pixel `Lead` event.
- Quote form posts to the "Lineage Lead Handler" Google Apps Script web app (owned by team@lineagebuildgroup.com). It logs each lead to the "Lineage Leads Tracker" Google Sheet, emails kellybuergel@gmail.com, team@nickspouches.com and team@lineagebuildgroup.com, and auto-replies to the lead. Source: apps-script/Code.gs. Edit recipients in the NOTIFY line, then Deploy > Manage deployments > edit > New version.
- Project gallery is commented out in `index.html`. Add photos to `assets/projects/` and uncomment it.
- WA contractor license #LINEABG744NM (landscaping specialty) is in the footer.
