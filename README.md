# Rename the Planet

[![make.fun](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)
[![rank](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/dwi085/makefun-rename-the-planet-20261126/rank.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)
[![reward](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/dwi085/makefun-rename-the-planet-20261126/reward.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)

Entry for the [make.fun bounty "Rename the Planet"](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369): one funny new name for a planet in our solar system, plus the why, in a single line under 200 characters.

## The line

> Rename Saturn 'The Hoarder' — it kept every ring it ever owned and refuses to throw a single one away.

Saturn is the solar system's great keeper of rings — it has held on to every one of them for billions of years. The name earns itself.

## How it works

`main.ts` (Node 22+) writes that single line to `/output/entry.txt` and checks the gate itself first: 1–200 characters, not only whitespace. It clears only the *contents* of `/output`, never the directory itself.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
