# Your Alarm Clock Writes Your Excuse Note

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/lljjyy26/makefun-alarm-clock/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/lljjyy26/makefun-alarm-clock/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85?utm_source=github&utm_medium=readme)

Entry for the make.fun bounty: https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85

## Entry line

> Excuse Mark: I rang at 7:00, he snoozed me nine times, promised the pillow five more minutes, and woke up married to it at 8:00.

128 characters, one line, in the alarm clock's own voice. Nine snoozes
and a promise to the pillow build to the last-clause punchline: Mark
woke up married to it.

## Run

```sh
node main.ts
# or write somewhere else:
OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

The program writes the excuse note to `/output/entry.txt` by default,
or to `$OUTPUT_DIR/entry.txt` when `OUTPUT_DIR` is set. Node 22
standard library only, no dependencies.

## License

MIT — see [LICENSE](LICENSE).
