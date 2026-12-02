# Releasing coh-content-db-homecoming

A release starts with a version commit and a matching Git tag on `master`. Pushing the tag starts the [Release workflow](.github/workflows/release.yml). The workflow publishes to npm and prepares a GitHub release draft. The person or agent running the release publishes that draft with the changelog notes.

| Release | Example tag | npm dist-tag | GitHub release | GitHub Pages |
| --- | --- | --- | --- | --- |
| Stable | `v2.3.1` | `latest` | Public release | Deploys bundles and image resources |
| Prerelease | `v2.3.0-beta.0` | `beta` | Public prerelease | Skips deployment |

### 1. Identify the release

Use a clean checkout of this repository, Node.js 24 LTS with npm, and an authenticated GitHub CLI. The releasing account needs to push to `master`, create tags, read Actions runs, and edit releases. The workflow handles npm authentication through GitHub Actions.

Run the commands from the repository root in the same shell, and resolve any failed check before continuing. Check that `origin` points to `n15g/coh-content-db-homecoming` and that `git status --short` is empty before switching branches.

```sh
export GH_REPO=n15g/coh-content-db-homecoming
git remote get-url origin
git status --short
git switch master
git fetch origin --tags
git merge --ff-only origin/master
git rev-list --left-right --count origin/master...HEAD
```

Both counts should be zero. Review the changes since the previous release. For a stable release following a prerelease, cover the changes since the last stable tag.

```sh
git tag --merged HEAD --list 'v*' --sort=-creatordate | head
```

Set `previous_tag` to that baseline and `version` to the intended SemVer without its leading `v`. These assignments are a historical example. Substitute the actual values for each release.

```sh
previous_tag=v2.3.0
version=2.3.1
tag="v$version"
git log --first-parent --oneline "$previous_tag"..HEAD
git diff --stat "$previous_tag"..HEAD
git tag --list "$tag"
npm view coh-content-db-homecoming versions --json --registry=https://registry.npmjs.org
```

Choose the increment from the changes to the public package interface. Recent content-only additions and corrections have used patch versions. Confirm the proposed version is unused both in Git and on the public npm registry. Resolve any registry lookup error before proceeding.

### 2. Write the notes and prepare the tagged commit

Add a section at the top of [CHANGELOG.md](CHANGELOG.md) using the existing `## [VERSION] - YYYY-MM-DD` format and the release date. Summarize the user-visible changes under the applicable headings, link contributing PRs, and call out packaging or compatibility changes that affect consumers. Include merged and directly committed changes.

```sh
git diff -- CHANGELOG.md
git add CHANGELOG.md
git commit -m "Changelog $version"
npm version "$version"
git show --stat --oneline HEAD
git rev-parse HEAD "$tag^{commit}"
```

With the repository's standard npm settings, `npm version` updates `package.json` and `package-lock.json`, commits them, and creates the local tag. Confirm both SHAs above match and the commit contains both manifest updates. Rollup reads the version from `package.json` when building the bundle headers.

### 3. Validate and push

```sh
npm ci
npm run validate
npm pack --dry-run
node -p "require('./dist/bundle.head.json').version"
node -p "require('./dist/bundle.json').header.version"
git status --short
```

Continue when lint, type checking, tests, and build pass, both headers report the intended version, and the working tree is clean. Inspect the pack listing for the CommonJS and ESM entry points, type declarations, both JSON bundles, and supporting package documents.

Push the branch and this release's tag together. **This push triggers public npm publication.**

```sh
git push --atomic origin master "refs/tags/$tag"
```

### 4. Follow the workflow and check distribution

Locate the tag's push run by its workflow, tagged commit, and tag name. Repeat the lookup if the run ID is still empty.

```sh
run_id=$(gh run list --workflow release.yml --event push --commit "$(git rev-parse "$tag^{commit}")" \
  --json databaseId,headBranch --jq ".[] | select(.headBranch == \"$tag\") | .databaseId")
```

Watch that run through completion, then verify npm.

```sh
gh run watch "$run_id" --exit-status
npm view "coh-content-db-homecoming@$version" version --registry=https://registry.npmjs.org
npm view coh-content-db-homecoming dist-tags --json --registry=https://registry.npmjs.org
```

The release job installs dependencies, validates, builds, and publishes the public npm package with provenance. Confirm the exact version and the expected dist-tag in the table above. For a stable release, also check that the Pages deployment succeeded and that the live header and full bundle both report the released version. Allow for deployment and cache propagation.

```sh
pages=https://n15g.github.io/coh-content-db-homecoming
curl -fsSL "$pages/bundle.head.json" | node -p 'JSON.parse(require("fs").readFileSync(0)).version'
curl -fsSL "$pages/bundle.json" | node -p 'JSON.parse(require("fs").readFileSync(0)).header.version'
```

### 5. Publish the GitHub release

Inspect the workflow-created draft for the exact tag. Its assets should match the files in `dist/`, including both JSON bundles, the declaration file, both JavaScript formats, and their source maps. Verify that `isPrerelease` matches the release channel.

```sh
gh release view "$tag" --json tagName,isDraft,isPrerelease,assets --jq '{tagName,isDraft,isPrerelease,assets:[.assets[].name]}'
```

Extract the body of this version's changelog entry from the tagged commit. Review the output for the expected headings, bullets, and links before publishing.

```sh
notes_file=$(mktemp)
git show "${tag}:CHANGELOG.md" | awk -v version="$version" '
  /^## / { if (found) exit; found = ($2 == "[" version "]"); next }
  found && /^---$/ { exit }
  found { print }
' > "$notes_file"
cat "$notes_file"
```

Publish the existing draft with the tag as the title and the reviewed notes as the body. The draft retains its assets and prerelease setting.

```sh
test -s "$notes_file" && gh release edit "$tag" --title "$tag" --notes-file "$notes_file" --draft=false
gh release view "$tag" --json url,tagName,isDraft,isPrerelease,name,body,assets
```

Confirm that the release is public (`isDraft: false`) with the expected notes, assets, and channel. Report the tag, commit, GitHub release URL, npm version and dist-tag, and stable Pages verification when applicable.

### Recovering a partial release

Use `gh run view "$run_id" --log-failed` to identify the failed step. Check the exact npm version, the GitHub release for the tag, and the Pages job before retrying.

- **Before npm publication** — If the version is still unused and the failure was transient, rerun failed jobs with `gh run rerun "$run_id" --failed` and watch the run again.
- **After npm publication** — npm versions are immutable. Resume the unfinished GitHub or Pages work using the existing tag and the original run's artifacts. If draft creation failed, download `package-dist` with `gh run download "$run_id" -n package-dist -D "$asset_dir"` into an empty temporary directory assigned to `asset_dir`. If the release is missing, create a draft with `gh release create "$tag" "$asset_dir"/* --verify-tag --draft --title "$tag"`, adding `--prerelease` for a prerelease. If it already exists, upload any missing assets to it. Finish with the changelog and publication checks above.
- **Pages deployment failure** — If only the deployment job failed and its Pages artifact is available, rerun the failed job and verify the live bundles. If the stable Pages artifact was never uploaded, restore the Pages deployment from the tagged resources and released bundles before declaring the release complete.
- **Incorrect published content** — Prepare a corrected version and a new tag. Keep the published version and its tag paired with their original commit.
