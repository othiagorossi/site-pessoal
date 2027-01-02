---
title: "Real-time dengue: São Paulo and Lavras"
description: "A mechanistic dengue model in NetLogo, driven by observed temperature and humidity and fitted every week to InfoDengue case data with a particle filter."
layout: "model"
date: 2026-12-29
updated: "new data every week"
netlogo: "https://raw.githubusercontent.com/othiagorossi/abm-dengue/main/model/abm-dengue.nlogox"
repository: "https://github.com/othiagorossi/abm-dengue"
notice: "This is not an official forecast and must not guide health decisions. Official bulletins come from the health departments and from InfoDengue."
---

**How to use it.** Pick the city and season, click `setup` (the model downloads the latest data) and then `go`. The model fits the epidemic week by week and then projects the coming weeks. To test it on the past, pick an earlier season and cut the data at a given week with `use-data-until-week`; cases after the cut are shown in grey.

**What is behind it.** People move through susceptible, incubating, infectious and recovered; *Aedes aegypti* mosquitoes through susceptible, incubating and infectious. How often mosquitoes bite, how long they live, how long the virus takes to reach their saliva and how many mosquitoes emerge all depend on temperature, following laboratory curves (Mordecai et al., 2017). Each dot in the model view is a hypothesis about what is not measured, such as mosquitoes per person and the share of infections that get reported. Every week, hypotheses that explain the cases poorly tend to disappear and those that explain them well multiply with small mutations: a particle filter.

**How well it does.** We tested the model on every season from 2015/16 to 2025/26, projecting from seven different weeks in each season.

| City | Weeks ahead | Observation inside 50% band | Observation inside 90% band | Typical model error | Typical error of repeating the last value |
|---|---|---|---|---|---|
| São Paulo | 1 | 61% | 91% | 20% | 15% |
| São Paulo | 2 | 44% | 81% | 39% | 26% |
| São Paulo | 4 | 39% | 73% | 90% | 57% |
| São Paulo | 8 | 36% | 65% | 3.4× | 2.2× |
| Lavras | 1 | 62% | 91% | 43% | 40% |
| Lavras | 2 | 64% | 88% | 58% | 48% |
| Lavras | 4 | 53% | 84% | 2.2× | 82% |
| Lavras | 8 | 56% | 81% | 3.3× | 2.6× |

Uncertainty bands are reasonable for the first weeks, and on average the model does not beat the rule of repeating the last observation. Its value is in explaining why the curve goes where it goes and in showing the uncertainty. Details are in the model's Info tab and in the repository.

Data: InfoDengue (Fiocruz and FGV), refreshed every Thursday by a GitHub Actions job.
