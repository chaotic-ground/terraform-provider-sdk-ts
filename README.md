# terraform-provider-sdk-ts

The TypeScript Terraform Provider SDK by [entropitor](https://entropitor.com/tf-sdk/).

This repository is an unofficial, automatically synced copy of `libs/terraform-provider-sdk` from [entropitor/terraform-providers](https://github.com/entropitor/terraform-providers), packaged so that it can be installed from git. Upstream keeps the package private and unpublished. Use it at your own risk.

## Install

Releases are tags named `vX.Y.Z`. Each tag holds the compiled `dist/`, so nothing is built at install time. Pick the newest `vX.Y.Z` from the [tags](https://github.com/chaotic-ground/terraform-provider-sdk-ts/tags). The `source-vX.Y.Z` tags there mark the release commits on `main` and hold no `dist/`. The version numbers are this mirror's own and unrelated to upstream, which publishes no versions.

```sh
npm install @entropitor/terraform-provider-sdk@github:chaotic-ground/terraform-provider-sdk-ts#v0.1.1
# or
pnpm add @entropitor/terraform-provider-sdk@github:chaotic-ground/terraform-provider-sdk-ts#v0.1.1
```

The package keeps its upstream name, `@entropitor/terraform-provider-sdk`, so code written against upstream works unchanged.

It depends on [hashicorp-plugin-ts](https://github.com/chaotic-ground/hashicorp-plugin-ts), which is installed from git the same way. The daily sync moves that dependency to the newest `vX.Y.Z` tag of hashicorp-plugin-ts, which leads to a new release here.

## Runtime warning

Every provider built with this SDK shows a warning to its users that credits the SDK and links to the author's course. The upstream [NOTICE](NOTICE) requires keeping that warning, so this repository leaves it as it is, and CI fails if it disappears.

## How it is synced

Every day, [`sync.yml`](.github/workflows/sync.yml) extracts the history of `libs/terraform-provider-sdk` (plus `LICENSE` and `NOTICE`) from upstream with `git filter-repo`, stores it in the `upstream` branch and merges it into `main`. If the merge conflicts, it opens an issue instead. [release-please](https://github.com/googleapis/release-please) then proposes a release from the merged commits. When that release is merged, [`release.yml`](.github/workflows/release.yml) builds the package and pushes the `vX.Y.Z` tag.

## Changes from upstream

Upstream files are not modified. This repository only adds files:

- `package.overlay.json` and `scripts/package.mjs`, which turn the upstream `package.json` into an installable one on release: a version, `exports` and `types`, the runtime dependencies that the upstream monorepo hoisted, and git URLs instead of `workspace:` dependencies.
- `tsconfig.build.json`, a standalone version of the upstream monorepo's TypeScript settings.
- `scripts/build.sh`, `scripts/check.sh`, the workflows, the release-please files and this README.

## License

Apache License 2.0, see [LICENSE](LICENSE). Copyright entropitor BV. The [NOTICE](NOTICE) file is part of the license terms and is included in every release. Derivative works must keep it, and must keep the runtime warning that the SDK shows to provider users.
