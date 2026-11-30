#!/usr/bin/env bash
# Builds @guardian/cartoforme and commits the result to the `alpha-release` branch,
# so that consumers can install it with `github:guardian/cartoforme#alpha-release`.
set -euo pipefail

branch=alpha-release
root=$(git rev-parse --show-toplevel)
sha=$(git -C "$root" rev-parse --short HEAD)

if [ -n "$(git -C "$root" status --porcelain)" ]; then
	echo "The working tree is not clean." >&2
	exit 1
fi

npm run build -w @guardian/cartoforme

work=$(mktemp -d)
trap 'git -C "$root" worktree remove --force "$work" 2>/dev/null || true' EXIT

if git -C "$root" show-ref --verify --quiet "refs/heads/$branch"; then
	git -C "$root" worktree add "$work" "$branch"
else
	git -C "$root" worktree add --detach "$work"
	git -C "$work" checkout --orphan "$branch"
fi

git -C "$work" rm -rf --quiet . || true
find "$work" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

cp -R "$root/packages/guardian/dist" "$work/dist"

node -e '
const pkg = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"))
delete pkg.private
delete pkg.scripts
delete pkg.devDependencies
pkg.version = `0.0.0-alpha.${process.argv[2]}`
require("fs").writeFileSync(process.argv[3], JSON.stringify(pkg, null, 2) + "\n")
' "$root/packages/guardian/package.json" "$sha" "$work/package.json"

git -C "$work" add -A -f
git -C "$work" commit -m "release: alpha from $sha"
echo "Committed to $branch. Push with: git push origin $branch"
