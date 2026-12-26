---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
# kurz: ""  # höchstens fünf Wörter, wenn der Titel allein rätselhaft ist
date: {{ .Date }}
draft: true
description: ""  # ein bis zwei Sätze, steht in Listen, Suche und Vorschau
tags: []
categories: []  # Agenten | Nachrichten | Notizen und Aufgaben | Karten und Bilder | Tasten und Technik | Server und Netz | Lernen und Spielen
# series: ["Projektname"]
# status: "abgelegt"
featured_image: ""  # Vorschaubild, muss auch im Text stehen. Leer: erstes Bild im Text, sonst das Zimmer
---
