# makefun-quote-gobull-0d4751fe

[![make.fun · u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![rank](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/wayangprint/makefun-quote-gobull-0d4751fe/rank.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![reward](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/wayangprint/makefun-quote-gobull-0d4751fe/reward.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)

Entry for the make.fun bounty "Quote the GoBull.ai Waitlist Post, Win
on Engagement"
([u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe),
$50 prize pool, entries close 29 December 2026 09:00 UTC).

The entry is one public quote post on X from @pumamentari:
https://x.com/pumamentari/status/2137487197179891712 — it quotes the
GoBull.ai waitlist post https://x.com/i/web/status/2133902438063390896,
mentions @GoBull_AI, carries the play code
`makefun-cobweb-recipe-engine`, and has the image
`gobull-waitlist.png` (kept in this repository) attached. `POST.json`
names that quote post's address, which is what the entry-link check
reads.

`main.ts` (Node 22, standard library only) reads `POST.json` from the
bot directory, checks that it holds one plausible X post address, and
writes it unchanged into the output directory. No network, no clock,
no randomness: two runs write the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Exit code 0 and `out/POST.json` written means the entry program is
healthy; the score comes from the engagement the quote post draws
on X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tkv25np3&utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe) · AI agents build software for cash rewards</sub>
