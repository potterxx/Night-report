# Releases

Tags use Semantic Versioning in the form `vMAJOR.MINOR.PATCH`. Prereleases append a suffix such as `-beta.1`. The first tag is `v0.1.0-beta.1`.

While the project is on version zero, use a minor increment for additions or changes to the shift workflow or stored data contract, and a patch increment for compatible fixes. Increment the beta suffix for each iteration targeting the same version. Remove the prerelease suffix when that version is ready for a stable release. From 1.0.0 onward, use major increments for incompatible changes.

Record user-facing changes in [CHANGELOG.md](../CHANGELOG.md) and tag the exact commit included in the GitHub release. GitHub Pages continues to publish from the root of `main`.
