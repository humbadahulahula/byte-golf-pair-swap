# Byte Golf Pair Swap

Swap every adjacent pair of characters on each line, code point by code point. A trailing odd character stays in place; only LF ends a line.

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/humbadahulahula/byte-golf-pair-swap/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/humbadahulahula/byte-golf-pair-swap/reward.svg)

[Bounty on make.fun](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)

Node 22 runs `main.ts`; it reads the one file in `/input` and writes the pair-swapped text to `/output` with the matching `.out` name. A single regex pass over non-LF character pairs does the swap, so pairs never cross lines. Examples: `abcd` becomes `badc`, and `abc` becomes `bac`.
