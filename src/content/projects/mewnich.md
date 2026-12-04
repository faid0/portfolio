---
title: "Mewnich"
description: "A Chrome and Firefox extension that flags potentially distressing text in English and German while keeping page analysis on the device."
category: "Software"
status: "Featured"
context: "hackaTUM · Team project"
date: "November 2026"
recognition: "2nd place · City of Munich challenge"
cover:
  src: "/projects/mewnich-demo.webp"
  width: 1200
  height: 758
  alt: "Mewnich highlights a passage and replaces its image in the extension’s local demo."
  caption: "Mewnich popup and local demo, captured from the public repository build"
  variant: "browser"
  popup:
    src: "/projects/mewnich-popup.webp"
    width: 527
    height: 569
tags: ["TypeScript", "WXT", "ONNX", "Browser extensions", "Playwright"]
repo: "https://github.com/faid0/Mewnich"
order: 2
---

I led technical development in a team of three at hackaTUM 2026. We wanted to give readers more control over how they encounter distressing news without removing the story from the page. We placed second in the City of Munich challenge. The [hackathon submission on Devpost](https://devpost.com/software/mewnich) shows the extension and the team’s work.

## Detecting context in the browser

The extension ships with a rule-based detector and an optional experimental classifier. The rules look for context such as negation and recovery, since a distressing keyword can also appear in a story about a successful rescue. The classifier uses a multilingual encoder through local ONNX inference. The popup explains each flag and can highlight the passage on the page.

Both detection modes work offline once their assets are bundled, and scanned text stays on the device. Image replacement is optional, with a way to restore the original image. The separate good-news widget fetches public RSS feeds when enabled.

## Testing the extension

The repository includes automated integration tests for detection, highlights, and updates to page content. Chromium browser tests also exercise both detectors against local fixtures, including offline inference and image restoration. Arbitrary page layouts and ambiguous wording remain difficult, especially when the context of a story spans several parts of a page.
