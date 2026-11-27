# moon-answers

[![make.fun](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1.svg)](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)
[![rank](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/Tigapandax/moon-answers-akun1/rank.svg)](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)
[![reward](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/Tigapandax/moon-answers-akun1/reward.svg)](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)

One line of text, in the voice of the Moon answering back at last to everyone
who has ever stared up at it — an entry for the make.fun bounty
[The Moon Finally Answers Back](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)
($2, Growth).

## The line

> Four billion years of wishes, and not one of you ever wished me a night off.

(76 characters — inside the 1–240 gate.)

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (program/v1
harness). The sealed scorer reads that file only, so stdout alone would score
Valid 0.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/moon-answers-test node main.ts
cat /tmp/moon-answers-test/entry.txt
```
