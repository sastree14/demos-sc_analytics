# Selective public release (same commercial source)

The public build deliberately does not publish the whole commercial repository. The release manifest is `public-releases.json`; both arrays begin empty. **Do not edit the commercial `industry-lab/releases.json`** for public releases. The source branch is based on the verified commercial production commit. Carry the release tooling forward when the commercial source changes.

1. For Logistics, change the public manifest to `{"publicSectors":["SC01"],"publicServices":[]}`. Retain previous entries as new releases are added. Seven service IDs are listed in the builder. Do not publish without explicit approval.
2. Run `node --test tests/public-release.test.mjs`, `npm test` and `node scripts/build-public-catalog.mjs`.
3. Serve **only** `public-catalog-build` on localhost. Inspect the released card and three layers, language navigation, agent, specialised solutions, and direct URLs of locked sectors/services in incognito. Shared sector routes cannot be changed through the sector query. The public industry picker always enforces the compiled allowlist. The generic services entry accepts exactly one published ID; missing/locked IDs return to the catalogue.
4. Deploy **only the generated directory** to existing Vercel project `sc-analytics-demos-public` (never the repository root or the commercial project). Use a preview first; verify the stable alias in production after promotion. Keep the public analytics property separate. Do not change the commercial alias.
5. The public build contains no HTML routes for locked sectors/services; shared browser JS necessarily includes common engines and metadata. This is a staged publishing mechanism, **not an authorization boundary for source code**. The repository is currently public and the independently shared commercial link can still be opened by anyone with access to it. True confidentiality requires separately restricting the commercial deployment and repository, not a cosmetic lock.

Rollback: restore the previous manifest and rebuild, or promote the previous verified public deployment. Do not publish any additional demo during preparation.

This is the dedicated public-release branch. Root `vercel.json` deliberately builds only the release package; do not merge that deployment configuration into the commercial branch. The Vercel public project should deploy only this branch with `public-catalog-build` as output. A full branch checkout is never a public static deployment.
