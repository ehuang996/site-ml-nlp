# Chapter page template & style guide — ML & NLP site

Every chapter page lives in `site-ml-nlp/chapters/` and MUST use exactly this skeleton:

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>N · Chapter Title — Zero to Hero: ML & NLP</title>
<link rel="stylesheet" href="../assets/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"
  onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}]});"></script>
</head>
<body>
<main>
<div class="content">

<h1>Chapter Title</h1>
<p class="chapter-meta">Part N · ~XX min read · What this chapter assumes: ... · What you'll be able to do after: ...</p>

<!-- chapter body -->

</div>
</main>
<script>window.ROOT='../';</script>
<script src="../assets/nav.js"></script>
</body>
</html>
```

The sidebar and prev/next links are injected by `nav.js` — do NOT write your own nav.

## Math
- Inline math: `\(x_i\)` (backslash-paren, NOT single dollars — single `$` does not render).
- Display math: `$$ ... $$` on its own lines.
- LaTeX must not contain raw `<` or `>` — use `\lt`, `\gt`.

## Callout boxes (use these liberally — they are the site's signature)
```html
<div class="box intuition"><div class="box-title">Intuition</div> <p>...</p></div>
<div class="box example"><div class="box-title">Worked example</div> <p>...</p></div>
<div class="box warning"><div class="box-title">Common confusion</div> <p>...</p></div>
<div class="box mathbox"><div class="box-title">The math</div> <p>...</p></div>
<div class="box project"><div class="box-title">Why this matters</div> <p>...</p></div>
<div class="box paper"><div class="box-title">Key paper</div> <p><strong>Title</strong> (First-author et al., year) — <a href="https://arxiv.org/abs/XXXX.XXXXX">arXiv</a>. Two-sentence takeaway.</p></div>
```

The "Why this matters" box connects material to (pick what fits): where the idea shows up in
modern LLM practice, what exam/homework problems test it, or how it underpins real NLP
research. Ground every claim in verified sources — do not invent.

## Check-your-understanding (end of every major section or chapter)
```html
<div class="checkpoint"><div class="box-title">Check your understanding</div>
<details><summary>Question text?</summary><p>Answer.</p></details>
</div>
```
Where the practice-set catalog (practice.md) lists problems on this chapter's topic,
add a final line in the checkpoint box: "Practice: hw2 Q3, quiz2 Q7–9" (etc.).

## Figures
Inline SVG, schematic and clean: `fill="#d9f2ee"`, `stroke="#0f766e"` for highlighted blocks;
`fill="#f4f1ea"`, `stroke="#999"` for plain blocks; font-size 13–14. Wrap in
`<figure>...<figcaption>Figure N — ...</figcaption></figure>`. Define arrowheads once per svg:
`<defs><marker id="arr1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#555"/></marker></defs>`
with UNIQUE marker ids per svg on the page (arr1, arr2, ...). Every svg needs a viewBox.

## Pedagogy rules (non-negotiable)
1. **Assume zero prior knowledge beyond the listed prerequisites.** Define every term at first use.
2. **Intuition before formalism.** Every equation gets a plain-English explanation of every symbol immediately after.
3. **One worked numeric example per core concept** — tiny dimensions (2–4), real numbers, arithmetic shown. Where a canonical worked example exists, reuse it and present it directly: "work the example directly:".
4. **Build on previous chapters explicitly** and cross-link: `<a href="03-foo.html">Chapter 3</a>`.
5. Cite real papers with real links verified against the original source. Never invent links; skip anything flagged [unverified].
6. End every chapter with: `<h2>Summary</h2>` (5–8 bullets), a final checkpoint box, and `<h2>Going deeper</h2>` (3–5 external resources).
7. Length: ~2,500–4,500 words of prose plus boxes/figures. Do not pad; do not truncate.
8. Tone: warm, direct, second person, like a great TA. No corporate filler.
