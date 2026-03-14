# Remix

**Style transfer for text.**

![Demo](screenshot.png)

## Concept

Remix applies pop culture and genre filters to any text, like Instagram filters but for writing. Paste a boring email, a news article, or any paragraph and instantly see it transformed through the voice of a Film Noir detective, a Wes Anderson screenplay, or a Shakespearean soliloquy. The results are entertaining, surprising, and occasionally illuminating.

## Style Lenses

| Lens | Description |
|------|-------------|
| 🕵️ **Film Noir Narrator** | Dark, cynical, rainy streets and world-weary suspicion |
| 🎬 **Wes Anderson** | Whimsical, precise, pastel-tinted feelings |
| 🦋 **David Attenborough** | Nature documentary wonder and gravitas |
| 🎭 **Shakespeare Soliloquy** | Iambic pentameter, thee and thou |
| 🏟️ **Sports Commentator** | Breathless, play-by-play energy |
| ⚡ **Anime Episode Recap** | Dramatic power levels and "previously on..." |
| 📊 **Corporate Memo** | Buzzwords, synergy, and action items |
| 📖 **Children's Storybook** | Gentle, cozy, once-upon-a-time warmth |

## Getting Started

```bash
git clone <repo-url>
cd primitive-remix
npm install
```

Create a `.env.local` file:

```
ANTHROPIC_API_KEY=your-key-here
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How It Works

1. **Paste** any text into the input area (or use the sample text)
2. **Pick a lens** from the grid of 8 style cards
3. **See the split view** comparing your original text side-by-side with the remix
4. **Chain remixes** — feed the output back in and apply a different lens for layered transformations

## Stack

- **Next.js** — App Router with API routes
- **Tailwind CSS** — Styling and layout
- **Claude API** — Powers the style transformations via carefully crafted system prompts

## Part of

This is one of 7 demos for **New Interaction Primitives for GenAI** — a collection exploring novel UI patterns for working with large language models.
