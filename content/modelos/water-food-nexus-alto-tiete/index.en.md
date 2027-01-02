---
# DRAFT for Thiago to review: title, description, notice and text below.
title: "Water–food nexus in the Alto Tietê"
description: "An agent-based model of the 36 municipalities of the Alto Tietê basin: farmers irrigate, adopt solar pumps and lose land to the city, under IPCC climate scenarios and different water-governance arrangements."
layout: "model"
date: 2027-01-02
label: "Model from the Water article"
netlogo: "https://raw.githubusercontent.com/othiagorossi/site-pessoal/main/content/modelos/water-food-nexus-alto-tiete/wef_nexus_watershed_alto_tiete.nlogox"
repository: "https://github.com/othiagorossi/wef-nexus-abm-br-watersheds-climate"
doi: "10.3390/w18192406"
notice: "Browser version of the model published in the journal Water. The article's results come from repeated runs of each scenario in NetLogo 7.0.4; a single run here shows one trajectory only."
---

**How to use it.** Pick the climate scenario (`climate-scenario`) and the governance arrangement (`governance-mode`), click `Setup` (the model downloads the municipal data) and then `Go`. Each step is one year, from 1985 to 2065. `efficiency-gain` and `rebound-share` test an irrigation efficiency gain and how much of it comes back as extra use; `initial-utilisation` and `hectares-per-farmer` set how much of the permitted water is already used at the start and the size of each farm.

**What is behind it.** Each circle in the view is a municipality, with its 1985 native vegetation, farmland and urban areas from MapBiomas and its irrigation water permits from ANA, Brazil's water agency. Inside it, farmers decide how much to irrigate. From 2018 on, some of them adopt solar pumps along an innovation-diffusion curve; with nearly free energy, farmers with solar pumps irrigate more (rebound effect). When demand exceeds 80% of the water available in a municipality, governance steps in:

- **fragmented:** a fixed cut of half the irrigation;
- **calibrated-cut:** a cut of only what is needed to get back under the limit;
- **solar-gating:** new solar pumps are put on hold in stressed municipalities;
- **integrated:** both rules together.

Under SSP2-4.5 and SSP5-8.5, warming grows from 2025 to 2050 (up to +1.4 °C and +2.1 °C) and cuts available water by about 4% per degree. The city expands over farmland every year, faster where the urban area is larger and where water is short.

**The indices.** The water index is 1 minus water stress after restrictions, averaged over the municipalities that irrigate. The food index is the share of requested irrigation that was actually applied. The *WEF Index* monitor is the mean of the two, the article's water–food composite index. The energy index measures solar-pump diffusion relative to the 20% ceiling and is reported separately, as the driver of the rebound.

**Data.** Land use and land cover: MapBiomas Collection 10.1, municipal statistics, CC BY-SA 4.0 licence. Water-use permits: ANA (open data). Regional warming: IPCC AR6. The file with the initial conditions of the 36 municipalities sits next to the model in this site's repository and follows the MapBiomas licence.

**Article.** Rossi, T. J. A.; Silvestrini, M. M.; Klapka, C. S.; Sarti, F. M. Modeling the Water–Food Composite Index in a Brazilian Peri-Urban Watershed: An Agent-Based Simulation Under Climate Change Scenarios. *Water*, 18(19), 2406, 2026.
