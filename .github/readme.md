<a name="readme-top"></a>

<div align="center">

# SibbyTavern

**A [SillyTavern](https://github.com/SillyTavern/SillyTavern) fork aiming for modern support, bugfixes, and stability improvements.**

</div>

**SibbyTavern** is my answer to the frustration of a mostly stale parent project where bugs kept accumulating and newer models received less and less support. It differs from other frontend projects (both in terms of other forks of SillyTavern's base architecture and entirely new frontends) in that it primarily aims to improve on what's already there, rather than building new systems from scratch. My core design philosophy was to make base SillyTavern more performant, so heaping on new features (or, less charitably, "bloat") would go against that philosophy.

## Installation
NOTE: Regardless of operating system, if you have a pre-existing SillyTavern install, you must COPY your data from that over. Do NOT move or cut the data - SibbyTavern is still early in development, so it is recommended to keep your original SillyTavern data as a backup. Relevant data locations:
- `SillyTavern\data`: where all your characters, personas, lorebooks, etc. live. Copy to `SibbyTavern\data` once install completes.
- `SillyTavern\public\scripts\extensions\third-party`: where all globally-installed extensions live. Copy to `SibbyTavern\public\scripts\extensions\third-party` once install completes.
- `SillyTavern\plugins`: where server-side plugin/extension files live. Copy to `SibbyTavern\plugins` once install completes.
- `config.yaml`, in root SillyTavern directory: Necessary if you want to keep your setting flags.
### Windows
Requires [Node.js 20+](https://nodejs.org) and Git.

1. Navigate to the directory you want to install SibbyTavern to (git clones will install in whatever directory you're in when you run the command).
2. Execute this sequence of commands:
```
git clone https://github.com/Phiarlan/SibbyTavern.git
cd SibbyTavern
```
(Optional, if you're a developer: `npm install --include=dev`)

3. For regular users, launch with Start.bat. For developers, `node server.js`.

### Termux
1. Termux itself: F-Droid (recommended) or GitHub releases.
2. Dependencies:
```
pkg install git nodejs-lts
```
3. Clone:
```
git clone https://github.com/Phiarlan/SibbyTavern -b staging
```
4. Run:
```
cd ~/SibbyTavern
bash start.sh
```
32-bit devices additionally need `pkg install esbuild` first.
## Updating

Two ways.

Method 1: Run UpdateAndStart.bat. That's it.

Method 2: `git pull`.

In either case, local changes should be saved with `git stash`, then `git pull`, then `git stash pop`. Do **not** follow the `git reset --hard` from SillyTavern - that just discards your local changes.

## Fork Differences
- Added multimodal support for all Gemini 4 variants and officially added all Gemini 4 variants.
- Added support for GLM-5.3 variants & GLM-5.4.
- Added Featherless chat completion per [PR \#5795](https://github.com/SillyTavern/SillyTavern/pull/5795) by ArEnSc and fixed bugs in the text completion endpoint.
- Fixed the API Connections button locking when switching chat completion sources.
- Added reasoning effort support for ZAI, Mistral, and Featherless.
- Increased tool call limit.
- Fixed UI regressions introduced by `staging` changes to style.css.
- Improved group chat performance when merge character definitions is enabled.
- Made codeblocks collapsible/expandable, instead of just always being open.
- Added interleaved thinking support for Mistral, DeepSeek, ZAI, and Featherless.
- Improved World Info performance.
- Integrated [PR \#5656](https://github.com/SillyTavern/SillyTavern/pull/5656) by Wolfsblvt plus further markdown fixes.
- Improved loading times for chats.
- Improved initial startup time.
- Fixed character avatar caching on Firefox.
- Fixed token count updates when editing a message.
- Fixed group chat tag filters locking up on new groups.

## Support
- For fork-specific bugs and additional feature requests, [open an issue](https://github.com/Phiarlan/SibbyTavern/issues).
- Original SillyTavern documentation, largely the same: [docs.sillytavern.app](https://docs.sillytavern.app)
- General SillyTavern community: the [SillyTavern Discord](https://discord.gg/sillytavern)
### Creator Support
If you want to support me and my work, consider donating to my Ko-fi! (https://ko-fi.com/sibdoesstuff)

If you need additional troubleshooting beyond GitHub issues, my Discord handle is siberys. Generally speaking, since I get a high volume of spambot friend requests, it is best to use GitHub issues first.

## License
This project is licensed under the GNU Affero General Public License v3.0. As a fork of [SillyTavern](https://github.com/SillyTavern/SillyTavern), SibbyTavern shares its license and history. See [LICENSE](https://github.com/Phiarlan/SibbyTavern/blob/staging/LICENSE) for details.

## AI Disclaimer
LLM tools were used for assistance with making SibbyTavern. The final code was human-reviewed and has been rigorously tested prior to release.

---
# SillyTavern
*The remainder of this readme is the original SillyTavern readme, reproduced for convenience:*
![][cover]

<div align="center">

English | [German](readme-de_de.md) | [中文](readme-zh_cn.md) | [繁體中文](readme-zh_tw.md) | [日本語](readme-ja_jp.md) | [Русский](readme-ru_ru.md) | [한국어](readme-ko_kr.md)

[![GitHub Stars](https://img.shields.io/github/stars/SillyTavern/SillyTavern.svg)](https://github.com/SillyTavern/SillyTavern/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/SillyTavern/SillyTavern.svg)](https://github.com/SillyTavern/SillyTavern/forks)
[![GitHub Issues](https://img.shields.io/github/issues/SillyTavern/SillyTavern.svg)](https://github.com/SillyTavern/SillyTavern/issues)
[![GitHub Pull Requests](https://img.shields.io/github/issues-pr/SillyTavern/SillyTavern.svg)](https://github.com/SillyTavern/SillyTavern/pulls)

</div>

---

SillyTavern provides a single unified interface for many LLM APIs (KoboldAI/CPP, Horde, NovelAI, Ooba, Tabby, OpenAI, OpenRouter, Claude, Mistral and more), a mobile-friendly layout, Visual Novel Mode, Automatic1111 & ComfyUI API image generation integration, TTS, WorldInfo (lorebooks), customizable UI, auto-translate, more prompt options than you'd ever want or need, and endless growth potential via third-party extensions.

We have a [Documentation website](https://docs.sillytavern.app/) to answer most of your questions and help you get started.

## What is SillyTavern?

SillyTavern (or ST for short) is a locally installed user interface that allows you to interact with text generation LLMs, image generation engines, and TTS voice models.

Beginning in February 2023 as a fork of TavernAI 1.2.8, SillyTavern now has over 300 contributors and 3 years of independent development under its belt, and continues to serve as a leading software for savvy AI hobbyists.

## Our Vision

1. We aim to empower users with as much utility and control over their LLM prompts as possible. The steep learning curve is part of the fun!
2. We do not provide any online or hosted services, nor programmatically track any user data.
3. SillyTavern is a passion project brought to you by a dedicated community of LLM enthusiasts, and will always be free and open source.

## Do I need a powerful PC to run SillyTavern?

The hardware requirements are minimal: it will run on anything that can run NodeJS 20 or higher. If you intend to do LLM inference on your local machine, we recommend a 3000-series NVIDIA graphics card with at least 6GB of VRAM, but actual requirements may vary depending on the model and backend you choose to use.

## Questions or suggestions?

### Discord server

| [![][discord-shield-badge]][discord-link] | [Join our Discord community!](https://discord.gg/sillytavern) Get support, share favorite characters and prompts. |
| :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |

Or get in touch with the developers directly:

* Discord: cohee, rossascends, wolfsblvt
* Reddit: [/u/RossAscends](https://www.reddit.com/user/RossAscends/), [/u/sillylossy](https://www.reddit.com/user/sillylossy/), [u/Wolfsblvt](https://www.reddit.com/user/Wolfsblvt/)
* [Post a GitHub issue](https://github.com/SillyTavern/SillyTavern/issues)

### I like your project! How do I contribute?

1. Send pull requests. Learn how to contribute: [CONTRIBUTING.md](../CONTRIBUTING.md)
2. Send feature suggestions and issue reports using the provided templates.
3. Read this entire readme file and check the documentation website first, to avoid sending duplicate issues.

## Screenshots

<img width="500" alt="image" src="https://github.com/user-attachments/assets/9b5f32f0-c3b3-4102-b3f5-0e9213c0f50f">
<img width="500" alt="image" src="https://github.com/user-attachments/assets/913fdbaa-7d33-42f1-ae2c-89dca41c53d1">

## Installation

For detailed installation instructions, please visit our documentation:

* **[Windows Installation Guide](https://docs.sillytavern.app/installation/windows/)**
* **[MacOS/Linux Installation Guide](https://docs.sillytavern.app/installation/linuxmacos/)**
* **[Android (Termux) Installation Guide](https://docs.sillytavern.app/installation/android-(termux)/)**
* **[Docker Installation Guide](https://docs.sillytavern.app/installation/docker/)**

## License and credits

**This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.**

* [TavernAI](https://github.com/TavernAI/TavernAI-v1) 1.2.8 by Humi: MIT License
* Portions of CncAnon's TavernAITurbo mod used with permission
* Visual Novel Mode inspired by the work of PepperTaco (<https://github.com/peppertaco/Tavern/>)
* Noto Sans font by Google (OFL license)
* Lexer/Parser by Chevrotain (Apache-2.0 license) <https://github.com/chevrotain/chevrotain>
* Icon theme by Font Awesome <https://fontawesome.com> (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
* Default content by @OtisAlejandro (Seraphina character and lorebook) and @kallmeflocc (10K Discord Users Celebratory Background)
* Docker guide by [@mrguymiah](https://github.com/mrguymiah) and [@Bronya-Rand](https://github.com/Bronya-Rand)
* kokoro-js library by [@hexgrad](https://github.com/hexgrad) (Apache-2.0 License)

## Top Contributors

[![Contributors](https://contrib.rocks/image?repo=SillyTavern/SillyTavern)](https://github.com/SillyTavern/SillyTavern/graphs/contributors)

<!-- LINK GROUP -->
[cover]: https://github.com/user-attachments/assets/01a6ae9a-16aa-45f2-8bff-32b5dc587e44
[discord-link]: https://discord.gg/sillytavern
[discord-shield-badge]: https://img.shields.io/discord/1100685673633153084?color=5865F2&label=discord&labelColor=black&logo=discord&logoColor=white&style=for-the-badge
