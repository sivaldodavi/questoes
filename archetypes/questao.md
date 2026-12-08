---
title: "{{ replace .Name "-" " " | title }}"
layout: "questao"
description: "Questão de {{ replace .Name "-" " " | title }}"
numero: 1
total: 20
tempo: "30:00"
tags:
  - "Matéria"
  - "Assunto"
  - "Banca Ano"
  - "Dificuldade"
alternativas:
  - letra: "A"
    texto: "Alternativa A"
  - letra: "B"
    texto: "Alternativa B"
  - letra: "C"
    texto: "Alternativa C"
  - letra: "D"
    texto: "Alternativa D"
  - letra: "E"
    texto: "Alternativa E"
gabarito: "C"
---

Enunciado da questão aqui.