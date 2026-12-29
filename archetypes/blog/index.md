---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
# kurz: ""  # höchstens fünf Wörter, wenn der Titel nur ein Projektname ist
date: {{ .Date }}
draft: true
description: ""  # ein bis zwei Sätze, steht in Listen, Suche und Vorschau
tags: []
categories: []  # genau eine, Auswahl nach .claude/skills/blog-writer/references/kategorien.md
# series: ["Projektname"]
# status: "abgelegt"
featured_image: ""  # Vorschaubild, muss auch im Text stehen. Leer: erstes Bild im Text, sonst das Zimmer
---
