---
title: "Dengue em tempo real: São Paulo e Lavras"
description: "Modelo mecanístico de dengue em NetLogo, movido por temperatura e umidade reais e ajustado toda semana aos casos do InfoDengue por um filtro de partículas."
layout: "model"
date: 2026-12-29
updated: "dados novos toda semana"
netlogo: "https://raw.githubusercontent.com/othiagorossi/abm-dengue/main/model/abm-dengue.nlogox"
repository: "https://github.com/othiagorossi/abm-dengue"
notice: "Não é uma previsão oficial e não deve orientar decisões de saúde. Os boletins oficiais são os das secretarias de saúde e do InfoDengue."
---

**Como usar.** Escolha a cidade (`city`) e a temporada (`season`), clique em `setup` (o modelo baixa os dados mais recentes) e depois em `go`. O modelo ajusta a epidemia semana a semana e, no fim, projeta as próximas semanas. Para testar o modelo no passado, escolha uma temporada antiga e corte os dados numa semana com `use-data-until-week`: os casos depois do corte aparecem em cinza. A interface e a aba Info do modelo estão em inglês.

**O que está por trás.** Humanos passam por suscetível, incubando, infeccioso e recuperado; mosquitos *Aedes aegypti*, por suscetível, incubando e infeccioso. Quantas vezes o mosquito pica, quanto vive, quanto tempo o vírus leva para chegar à saliva e quantos mosquitos nascem dependem da temperatura, segundo curvas medidas em laboratório (Mordecai et al., 2017). Cada ponto na vista do modelo é uma hipótese sobre o que não se mede, como quantos mosquitos há por pessoa e que fração das infecções vira caso notificado. Toda semana, as hipóteses que explicam mal os casos tendem a desaparecer e as que explicam bem se multiplicam com pequenas mutações: é um filtro de partículas.

**Quão bem acerta.** Testamos o modelo em todas as temporadas de 2015/16 a 2025/26, projetando a partir de sete semanas diferentes de cada temporada.

| Cidade | Semanas à frente | Dado dentro da faixa de 50% | Dado dentro da faixa de 90% | Erro típico do modelo | Erro típico de repetir o último dado |
|---|---|---|---|---|---|
| São Paulo | 1 | 61% | 91% | 20% | 15% |
| São Paulo | 2 | 44% | 81% | 39% | 26% |
| São Paulo | 4 | 39% | 73% | 90% | 57% |
| São Paulo | 8 | 36% | 65% | 3,4 vezes | 2,2 vezes |
| Lavras | 1 | 62% | 91% | 43% | 40% |
| Lavras | 2 | 64% | 88% | 58% | 48% |
| Lavras | 4 | 53% | 84% | 2,2 vezes | 82% |
| Lavras | 8 | 56% | 81% | 3,3 vezes | 2,6 vezes |

As faixas de incerteza são razoáveis nas primeiras semanas, e o modelo não ganha, em média, da regra de repetir o último dado. A vantagem dele é explicar por que a curva vai para onde vai e mostrar a incerteza. Os detalhes estão na aba Info do modelo e no repositório.

Dados: InfoDengue (Fiocruz e FGV), atualizados toda quinta-feira por um job do GitHub Actions.
