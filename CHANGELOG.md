# Changelog

## [2.0.7](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.6...v2.0.7) (2026-12-22)

### Improvements

- The hassfest validator image is updated to version 2026.12.3. ([#43](https://github.com/roquerodrigo/home-assistant-autopilot/pull/43))

## [2.0.6](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.5...v2.0.6) (2026-12-14)

### Improvements

- The hassfest image now uses home-assistant/hassfest 2026.12.2, updated from 2026.12.0. ([#38](https://github.com/roquerodrigo/home-assistant-autopilot/pull/38))
- Updated the fflate dependency to version 0.8.4. ([#40](https://github.com/roquerodrigo/home-assistant-autopilot/pull/40))

## [2.0.5](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.4...v2.0.5) (2026-12-07)

### Improvements

- Updated the hassfest image to version 2026.12.0 of home-assistant/hassfest. ([#34](https://github.com/roquerodrigo/home-assistant-autopilot/pull/34))

## [2.0.4](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.3...v2.0.4) (2026-12-01)

### Improvements

- The catalog checks image now uses an updated build of the HACS action image, picking up its latest changes. ([#28](https://github.com/roquerodrigo/home-assistant-autopilot/pull/28))

## [2.0.3](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.2...v2.0.3) (2026-11-30)

### Improvements

- Updated the bundled hassfest image to version 2026.11.3, so validation runs with the latest hassfest patch release. ([#25](https://github.com/roquerodrigo/home-assistant-autopilot/pull/25))

## [2.0.2](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.1...v2.0.2) (2026-11-16)

### Improvements

- Updated the bundled Home Assistant hassfest validator image to version 2026.11.1. ([#16](https://github.com/roquerodrigo/home-assistant-autopilot/pull/16))

## [2.0.1](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v2.0.0...v2.0.1) (2026-11-11)

### Improvements

- Updates the Home Assistant hassfest validator image used by the project to version 2026.11.0. ([#12](https://github.com/roquerodrigo/home-assistant-autopilot/pull/12))

## [2.0.0](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v1.0.2...v2.0.0) (2026-11-03)

### Breaking changes

- The reusable validation workflow is removed. Replace the job that calls it with a job that checks out the repository and runs the action as a step, as the README shows. ([#8](https://github.com/roquerodrigo/home-assistant-autopilot/pull/8))

## [1.0.2](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v1.0.1...v1.0.2) (2026-11-03)

This release fixes a publishing problem that made earlier releases unusable for every workflow that uses the action.

### Bug fixes

- Fixed releases 1.0.0 and 1.0.1 being published without the bundle the action runs, which made every workflow using it fail with a file-not-found error. ([#6](https://github.com/roquerodrigo/home-assistant-autopilot/pull/6))

## [1.0.1](https://github.com/roquerodrigo/home-assistant-autopilot/compare/v1.0.0...v1.0.1) (2026-11-03)

### Bug fixes

- The action could not be listed on the GitHub Marketplace because its description was too long; it is now shorter and can be listed and found there. ([#4](https://github.com/roquerodrigo/home-assistant-autopilot/pull/4))

## 1.0.0 (2026-11-03)

First release of Home Assistant Autopilot, validating Marketplace repositories and attaching their release assets.

### New features

- Validates Home Assistant Marketplace repositories for layout, hacs.json, declared versions, download size, hassfest and catalog rules, with nothing to configure. ([#1](https://github.com/roquerodrigo/home-assistant-autopilot/pull/1))
- Attaches the zip of an integration or the module of a dashboard card to a published release, refusing a tag that disagrees with the declared version. ([#1](https://github.com/roquerodrigo/home-assistant-autopilot/pull/1))
