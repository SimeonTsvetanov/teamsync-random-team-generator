# Changelog

All notable user-facing changes. Format: Keep a Changelog · SemVer.

## [Unreleased]

## [1.0.5] - 2026-12-08
### Added
- Under the FAQ, a link to the random team generator in Quizmage, a free toolkit for quiz and game nights that also includes TeamSync.

## [1.0.4] - 2026-11-22
### Changed
- The copied and shared teams can now name the app they were made in (for use inside Quizzard).

## [1.0.3] - 2026-11-22
### Changed
- TeamSync looks and works the same. Behind the scenes, the team screen is now a separate building block, so it can also run inside Quizzard.
### Fixed
- Names typed just before you close the app or switch to another one are no longer lost.

## [1.0.2] - 2026-11-10
### Changed
- AI agents: the make_teams tool declares that it is read-only, safe to repeat and works offline, so agent apps can run it without extra warnings.

## [1.0.1] - 2026-11-08
### Fixed
- AI agents: names pasted as text (numbered lists, bullets, emoji, chat messages) are cleaned like in the app.

## [1.0.0] - 2026-11-08
### Added
- TeamSync is rebuilt from scratch as a fast app you can install, and it works offline.
- Fair teams: every split is equally likely, and team sizes differ by at most one.
- TeamSync remembers your last list and number of teams on this device.
- English and Bulgarian (Settings → Language).
- Send the teams to WhatsApp or any other app; Copy gives a ready text for any chat.
- Paste a list from a chat: numbers, bullets and emoji are removed automatically.
- On Android, share a list from WhatsApp straight into TeamSync (after you install it).
- Links like ?teams=3 open TeamSync with 3 teams selected.
- AI agents can make teams too, with the local MCP tool make_teams.

[Unreleased]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/compare/v1.0.5...HEAD
[1.0.5]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/SimeonTsvetanov/teamsync-random-team-generator/releases/tag/v1.0.0
