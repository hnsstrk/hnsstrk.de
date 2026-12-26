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
featured_image: ""  # leer lassen: dann zeigt die Liste ein Bild aus dem Zimmer; sonst das Bild auch im Text einbinden
# toc: true
---
