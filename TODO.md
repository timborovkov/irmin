# Platform TODO

## Repository follow-up

- [ ] Complete a legal review of ELv2 licensing across the repository.
- [x] Publish the repository after a full-history secret scan and critical
  dependency remediation.
- [x] Enable private vulnerability reporting and appropriate repository
  rulesets.
- [x] Reconnect the Railway services after validating the monorepo pipelines
  and apply semantic root and watch paths.
- [x] Archive the five migrated standalone repositories after consumer cutover.
- [x] Review and remediate the deferred Dependabot security and dependency
  updates as a dedicated, tested batch, then re-enable version-update PRs.

## SDK releases

- [ ] Define the language-neutral SDK compatibility and release policy.
- [x] Publish the Go SDK from `sdks/go/` at `v0.1.0`.
- [x] Define namespaced monorepo tags for every language SDK.
- [ ] Add SDK templates only when the second language SDK is started.

## Tooling

- [ ] Separate Core's hermetic and environment-backed tests, fix the existing
  cache invalidation failures, and add the hermetic Core suite to default CI.
- [x] Restore the golangci-lint v2.6.1 pass bar on v2.15.0 so `make lint-go` is
  green after the Go 1.27.3 toolchain bump.
- [ ] Optionally tighten golangci-lint v2.15.0 checks (goconst, golines,
  sloglint context methods, staticcheck QF1012, gosec G118, gocognit) now that
  CI is green.
- [ ] Decide whether the two Node projects should eventually share a root pnpm
  lockfile and task runner; preserve independent lockfiles until then.
- [x] Add deployment path filters after current provider integrations are
  inventoried.

## AI runtime operations

- [ ] Run the credentialed OpenRouter candidate matrix and attach the
  prompt-free result artifact before promoting any model away from Claude
  Sonnet 5.5.
- [x] Complete the pre-launch OpenRouter cutover, guarded data reset, and
  removal of the direct Anthropic adapter, credential, package, and runtime
  backend switches.
- [x] Add generic pending-operation staging and authenticated one-time replay
  for destructive tools on the user MCP endpoint and Agent chat.
