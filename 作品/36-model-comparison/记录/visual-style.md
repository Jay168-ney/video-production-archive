---
name: "Model Atlas — Editorial"
version: "1.0"
style_prompt_short: "A restrained financial journal in motion. Warm paper, ink, large serif numerals, measured charts, and one ultramarine accent."
style_prompt_full: "Design a 1920×1080 data film with the discipline of a printed financial journal. Use genuine Noto Serif SC for Chinese headlines and Times for large numbers, paired with Noto Sans SC for chart annotations. Alternate warm paper and deep ink by chapter. Establish hierarchy through scale, quiet margins and hairline rules. Give each chapter a distinct composition: a typographic opener, horizontal capability bars, vertical cost columns, a labeled scatter plot, a speed chart and a closing editorial table. No rounded cards, rainbow model colors, luminous outlines, soft drop shadows, fake 3D, or animated number counters. Apply subtle static paper grain. Drive motion from narration: gently reveal the graphic, then shift emphasis to the compared pair. Use short editorial wipes and restrained framing moves. Preserve honest zero-based axes, model configurations, source notes, and missing values."
colors:
  primary:
    - name: "Paper"
      hex: "#ECE9E1"
      role: "Warm matte background"
    - name: "Ink"
      hex: "#20252A"
      role: "Text, primary data marks, dark chapter background"
  accent:
    - name: "Ultramarine"
      hex: "#2849C8"
      role: "One selected comparison or annotation on light backgrounds"
    - name: "Pale blue"
      hex: "#A2B9FF"
      role: "Corresponding accent on dark backgrounds"
typography:
  headline: "Noto Serif SC, 600, 68–138px"
  number: "Times, regular or italic, 100–310px"
  annotation: "Noto Sans SC, 400–500, 20–28px"
  caption: "Noto Sans SC, 400, 29px, no box"
layout:
  margins: "96px horizontal; header 58px; caption baseline around 966px"
  rules: "1px, muted ink"
  texture: "Static fine grain at 3.5% opacity"
motion:
  title: "Short clipped reveal"
  chart: "One controlled draw, then narration-driven emphasis"
  transition: "10-frame editorial wipe"
  camera: "A gradual 0.6% framing change within the safe margin"
---

Keep the initial video in the output directory. New exports use the name 大模型差距-编辑版.mp4.
