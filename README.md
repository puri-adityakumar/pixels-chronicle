# Pixel Chronicles

An AI agent skill for recreating videos, images, and written references as interactive WebGL pixel art.

<a href="docs/media/pixel-chronicles-demo.gif"><img src="docs/media/pixel-chronicles-demo.gif" alt="Animated reel of all ten Pixel Chronicles WebGL examples" width="100%"></a>

[Live gallery](https://puri-adityakumar.github.io/pixels-chronicle/) · [skills.sh](https://skills.sh/puri-adityakumar/pixels-chronicle/pixel-chronicles) · [Install the skill](#installation) · [MIT License](LICENSE)

## Overview

Pixel Chronicles guides a coding agent to recreate a reference’s composition, lighting, and motion in a standalone HTML file. The result runs offline in a WebGL-capable browser without the source media. The skill also supports reviewing existing scenes with matched screenshots, story beats, and sound cues.

## Installation

```sh
npx skills add puri-adityakumar/pixels-chronicle --skill pixel-chronicles
```

For manual installation, copy the [skill directory](.agents/skills/pixel-chronicles/) into your project’s `.agents/skills/` or `.claude/skills/` directory. Agents without skill discovery can read [SKILL.md](.agents/skills/pixel-chronicles/SKILL.md) directly.

## Usage

Attach a reference or describe a scene, then ask your agent to use `pixel-chronicles`. For a video, specify the shot or time range and the motion to preserve.

> Use Pixel Chronicles to recreate 0:03–0:09 of the attached ferry clip. Preserve the wake’s timing and let a tap switch on the cabin light.

Open the resulting HTML in your browser. The example pages offer a fullscreen control and start with sound muted; use the sound button or press `S` to enable it.

## Examples

The reel shows all ten [examples](examples/) in gallery order. Play them in the [live gallery](https://puri-adityakumar.github.io/pixels-chronicle/) or open `index.html` from a local checkout. No build step is required.

See the [development guide](docs/development.md) for adding examples and using the optional video sampler and browser capture tools.

## License

The skill, source code, and examples are available under the [MIT License](LICENSE). You may use, adapt, and redistribute them, including commercially, provided you retain the copyright and license notice.
