---
title: "Portfolio v2"
description: "This website, built with Astro and Markdown and served from my homelab."
category: "Frontend"
status: "Selected"
context: "Personal website"
date: "2026"
tags: ["Astro", "TypeScript", "Tailwind CSS", "daisyUI", "Docker", "GitHub Actions"]
repo: "https://github.com/faid0/portfolio"
order: 11
---

I wanted to be able to add project pages by writing Markdown and to host the resulting site on my own hardware. Astro builds the pages from content collections, and the site is served statically from my [homelab](/projects/homelab/).

The source is public. A separate private repository handles deployment through a self-hosted GitHub Actions runner on my Docker VM, behind a Caddy reverse proxy.
