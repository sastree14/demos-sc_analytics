# Public sector campaign release
Public production: https://sc-analytics-demos-public.vercel.app/industry-lab/
Public project: sc-analytics-demos-public (prj_2gPTlbZy3Spp3iEQpDV4epr3NnoV).
Commercial source: feature/industry-decision-lab-20261126. Keep its Vercel project protected.
DO NOT merge this branch into main or deploy the full commercial branch publicly.
The initial deployment contains only the portal, with publicSectors: []. The release manifest is explicit, never based solely on a date. CMI registry industry_public_release_v1 and launch tasks are the operational source.
For a planned opening: verify the authorized sector and approved commercial source revision; update manifest to contain that sector plus all previously released ones; build with Node 22:
```sh
node tools/build-public-release.mjs --source /path/to/reviewed-commercial-checkout --manifest /path/to/approved-releases.json --out /path/to/new-empty-output
```
For the initial locked portal no --source is necessary. Test the output in a local static server: inspect all 18 cards, actual released overview/try/deep routes, all closed paths 404, query ?review=1 remains locked, ?sector=SCxx cannot change a released deep page. Check 3 languages and mobile. Deploy ONLY output files to the existing public project (Vercel API file upload or a verified local CLI deployment). Vercel Git connection could not be created; do not assume auto-deploy on push. Keep old live deployment until release QA passes. Verify public alias and production HTTP before updating CMI registry and marking launch task complete. Never publish commercial URL in marketing.
Important: this is application-level isolation, not a promise of source-code confidentiality; the existing repository/history is public, and shared runtime modules for released sectors may be inspectable. Do not put customer or confidential data in demos. Commercial users require authorized Vercel access; no public bypass token.
