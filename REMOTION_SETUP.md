# Remotion + Claude Code Setup

Claude video pixels generate pannaadhu. Adhu **React code** ezhudhum, andha code **MP4-aa render** aagum.

## Status

| Step | Status |
|---|---|
| VS Code + Claude Code extension | Done |
| Claude CLI | Done (2.1.337) |
| Node.js / npm | Done (v26 / 10.5) |
| Remotion marketplace add | Done |
| Remotion plugin install | Done |
| Claude Code restart | Pending |
| First project create | Pending |

## Setup commands

```
claude plugin marketplace add remotion-dev/claude-code-plugin
claude plugin install remotion@remotion
```

Plugin install aana piragu Claude Code-a restart pannunga.

## Epdi prompt kudukkanum

1. Empty folder open pannunga (ex: `reels/remotion-demo`). Existing reels folder-la kalakkaadheenga.
2. Claude Code chat-la type pannunga:

```
/remotion:remotion-create <enna video venum>
```

3. Prompt template (copy, edit, paste):

```
/remotion:remotion-create Make a [duration]-second [ratio] [topic] [style] with [captions/music/etc]
```

### Examples

```
/remotion:remotion-create Make a 30-second 9:16 science facts short with animated captions
/remotion:remotion-create Make a 15-second 9:16 product promo for [product name] with bold text, price tag and CTA
/remotion:remotion-create Make a 20-second 9:16 reel intro with logo reveal and animated title
```

## Preview, change, render

1. Preview: `npx remotion studio` (browser-la open aagum)
2. Changes: chat-laye sollunga (ex: "caption color gold aakku", "intro 2 sec kammi pannu")
3. Render MP4: `npx remotion render`

## Edhukku set aagum / aagaadhu

- Set aagum: motion graphics, captions, explainers, product promos, facts Shorts
- Aagaadhu: realistic aalu, cinematic scenes (Kling / Seedance maadhiri AI video model venum). Andha clips-a Remotion-la serthu edit pannalaam.

## Note

- Company use-na Remotion license terms check pannunga; team size-a poruthu paid license thevaippadalaam.
- Claude Code-kku paid Claude plan (Pro / Max) illa Console account venum.
