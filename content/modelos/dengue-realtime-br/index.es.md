---
title: "Dengue en tiempo real: São Paulo y Lavras"
description: "Modelo mecanicista de dengue en NetLogo, impulsado por temperatura y humedad reales y ajustado cada semana a los casos de InfoDengue con un filtro de partículas."
layout: "model"
date: 2026-12-29
updated: "datos nuevos cada semana"
netlogo: "https://raw.githubusercontent.com/othiagorossi/abm-dengue/main/model/abm-dengue.nlogox"
repository: "https://github.com/othiagorossi/abm-dengue"
notice: "No es un pronóstico oficial y no debe orientar decisiones de salud. Los boletines oficiales son los de las secretarías de salud y de InfoDengue."
---

**Cómo usarlo.** Elija la ciudad (`city`) y la temporada (`season`), haga clic en `setup` (el modelo descarga los datos más recientes) y después en `go`. El modelo ajusta la epidemia semana a semana y, al final, proyecta las semanas siguientes. Para probarlo en el pasado, elija una temporada anterior y corte los datos en una semana con `use-data-until-week`; los casos después del corte aparecen en gris. La interfaz y la pestaña Info del modelo están en inglés.

**Qué hay detrás.** Las personas pasan por susceptible, incubando, infeccioso y recuperado; los mosquitos *Aedes aegypti*, por susceptible, incubando e infeccioso. Cuántas veces pica el mosquito, cuánto vive, cuánto tarda el virus en llegar a la saliva y cuántos mosquitos nacen dependen de la temperatura, según curvas medidas en laboratorio (Mordecai et al., 2017). Cada punto en la vista del modelo es una hipótesis sobre lo que no se mide, como cuántos mosquitos hay por persona y qué fracción de las infecciones se notifica. Cada semana, las hipótesis que explican mal los casos tienden a desaparecer y las que los explican bien se multiplican con pequeñas mutaciones: es un filtro de partículas.

**Qué tan bien acierta.** Probamos el modelo en todas las temporadas de 2015/16 a 2025/26, proyectando desde siete semanas distintas de cada temporada.

| Ciudad | Semanas adelante | Dato dentro de la banda de 50% | Dato dentro de la banda de 90% | Error típico del modelo | Error típico de repetir el último dato |
|---|---|---|---|---|---|
| São Paulo | 1 | 61% | 91% | 20% | 15% |
| São Paulo | 2 | 44% | 81% | 39% | 26% |
| São Paulo | 4 | 39% | 73% | 90% | 57% |
| São Paulo | 8 | 36% | 65% | 3,4 veces | 2,2 veces |
| Lavras | 1 | 62% | 91% | 43% | 40% |
| Lavras | 2 | 64% | 88% | 58% | 48% |
| Lavras | 4 | 53% | 84% | 2,2 veces | 82% |
| Lavras | 8 | 56% | 81% | 3,3 veces | 2,6 veces |

Las bandas de incertidumbre son razonables en las primeras semanas y, en promedio, el modelo no supera la regla de repetir el último dato. Su valor está en explicar por qué la curva va hacia donde va y en mostrar la incertidumbre. Los detalles están en la pestaña Info del modelo y en el repositorio.

Datos: InfoDengue (Fiocruz y FGV), actualizados cada jueves por un job de GitHub Actions.
