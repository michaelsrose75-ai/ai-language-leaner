# Copilot / AI Agent Instructions for ai-language-leaner

Quick orientation (what this project is)
- This is a small React Native mobile app scaffolded from `npx react-native init AILanguageLearner` that implements an "AI Language Learner".
- Key runtime: React Native (JavaScript / React) with platform-specific bits for iOS/Android.
- Main app entry: the `App` component in the project root (shown in `README.md` in this workspace). Screens referenced in the README: `HomeScreen`, `LessonScreen`, `ProgressScreen`.

Why structure matters
- The app is single-process mobile UI with three primary screens. State is persisted locally via `@react-native-async-storage/async-storage` (keys below). The app uses OpenAI's HTTP API at runtime to generate lesson content.
- Keep changes small and UI-focused. Avoid introducing backend services unless necessary — the current design expects on-device logic + remote OpenAI calls.

Immediate things an agent can do
- Fix / tidy missing or duplicate code in the screens (the `README.md` currently contains the full source of the screens). The `ProgressScreen` in the README contains duplicated/old fragments and a clearer, improved implementation — prefer the improved `loadStats` implementation.
- Replace the hard-coded `OPENAI_API_KEY` literal with a read-from-env pattern and clearly document where the secret is expected for local dev.
- Extract repeated styles/components (cards, buttons, stat tiles) into small shared files under `src/components` or `screens/components`.

Files and patterns to inspect (examples from this repo)
- `README.md` — currently doubles as a source file for `App`, `HomeScreen`, `LessonScreen`, and `ProgressScreen`. When editing, search README for the component code blocks shown.
- AsyncStorage usage (state keys): `selectedLang`, `lessons`, `streak`, `userLevel`, `consecutiveCorrect`. Agents should treat these keys as the canonical local persistence contract.
- OpenAI integration: plain axios POST to `https://api.openai.com/v1/chat/completions` with model `gpt-3.5-turbo` and a small prompt template. The prompt parsing uses simple regexes to extract "Prompt", "Answer", and "Explanation" fields. Keep changes conservative — tests/defensive parsing are good.
- Voice and TTS integration: `react-native-voice` (Speech -> transcription) and `react-native-tts` (speak prompt/answer). These are native modules; changes that affect their APIs must be validated on-device/emulator.

Build / dev / test workflows (discovered from project files)
- Install dependencies: npm/yarn as normal. The README shows React Native install commands.
- iOS: `cd ios && pod install` after `npm install` (requires macOS + Xcode when building the app). Note: we cannot run iOS builds inside the Linux devcontainer; mention that live testing requires macOS/device.
- Android: standard `react-native run-android` on a machine with Android SDK setup (not available in this container by default).
- Local env: README expects an `OPENAI_API_KEY` environment variable. Locally prefer injecting via `.env` or the platform-specific secrets for React Native; do not commit keys.

Conventions and common fixes seen in this repo
- Single-file components currently appear in the README; convert them to `screens/` files: `screens/HomeScreen.js`, `screens/LessonScreen.js`, `screens/ProgressScreen.js`, and `App.js` at project root. Keep component-level styles defined with `StyleSheet.create`.
- AsyncStorage values are stored as raw strings. Use parseInt guards when reading numeric values (example pattern already present in improved `loadStats`).
- Lesson generation uses regex to parse the assistant message. Add defensive fallbacks when matches aren't found; tests should mock axios responses.
- TTS language selection uses language.id mapping: `es -> es-ES`, `fr -> fr-FR`, default `en-US` — keep this mapping in a small helper for reuse.

Edge cases, caveats, and platform notes
- Native modules (`react-native-voice`, `react-native-tts`) require linking / pods on iOS and proper Android permissions (RECORD_AUDIO). Don't change their usage without verifying platform permission handling.
- The README contains example code with `OPENAI_API_KEY='YOUR_OPENAI_API_KEY'` inline — treat that as unsafe. Agents should recommend environment variables and `react-native-config` or similar.
- Network calls to OpenAI can fail silently; add better error handling around `axios.post` and surface errors in-screen (not just alerts) when appropriate.

Helpful examples to include in PRs (small, easy wins)
- Move the improved `ProgressScreen` implementation (the second version in README) into `screens/ProgressScreen.js` and remove the duplicated older code.
- Create a small `lib/openai.js` wrapper that reads the API key from process.env and handles the axios call + parsing into { prompt, answer, explanation }.
- Add unit tests for the regex parsing function (mocking axios) — can be Node-only tests with Jest, no native dependencies required.

When making changes, be conservative and explicit
- Mention which files you edit in the PR description and why. Provide small, focused commits: "extract ProgressScreen from README", "add openai parsing helper".
- Include guidance to testers: how to set OPENAI_API_KEY, how to run on emulator/device, and any Android/iOS permissions to grant.

If unsure, ask the maintainer for:
- Intended project layout (did they purposely keep components in README as a single-file demo?)
- Preferred approach for secrets in development (env, react-native-config, secrets manager)

That's it — if you want I can convert the README components into proper files, add the openai wrapper, and add a small unit test for the parser as the next step. Please tell me which of those you'd like first.
