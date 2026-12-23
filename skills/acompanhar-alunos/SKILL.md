---
name: acompanhar-alunos
description: Resume o andamento dos alunos na Gennesi, com desempenho por curso e pessoas sem atividade. Use quando a pessoa pedir relatório, engajamento, conclusão, progresso ou alunos parados na Gennesi.
---

# Acompanhar alunos na Gennesi

Precisa de `reports:read`. Esta skill só lê.

1. Comece por `gennesi_report_overview`, que traz os totais da organização.
2. Para comparar cursos, use `gennesi_report_course_performance` e siga o cursor até o fim.
3. Chame `gennesi_report_inactive_members` só se a pessoa quiser saber quem está parado. Ele traz nomes e e-mails. Pergunte quantos dias sem atividade contam (o padrão é 30).

Ao responder:

- Diga a hora dos dados (`snapshotAt`) e quantas matrículas entram em cada média. Curso com poucas matrículas não serve para comparar.
- Quando `averageProgressPercentage` vier vazio, escreva "sem dados", não zero.
- Não explique a causa de um número sem ter como provar. Sugira o que verificar.
- Mostre nomes e e-mails só quando forem necessários para a resposta.
