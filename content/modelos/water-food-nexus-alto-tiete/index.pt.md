---
# RASCUNHO para o Thiago revisar: título, descrição, aviso e texto abaixo.
title: "Nexo água–alimento no Alto Tietê"
description: "Modelo baseado em agentes dos 36 municípios da bacia do Alto Tietê: agricultores irrigam, adotam bombas solares e perdem terra para a cidade, sob cenários climáticos do IPCC e diferentes arranjos de governança da água."
layout: "model"
date: 2027-01-02
label: "Modelo do artigo na Water"
netlogo: "https://raw.githubusercontent.com/othiagorossi/site-pessoal/main/content/modelos/water-food-nexus-alto-tiete/wef_nexus_watershed_alto_tiete.nlogox"
repository: "https://github.com/othiagorossi/wef-nexus-abm-br-watersheds-climate"
doi: "10.3390/w18192406"
notice: "Versão para navegador do modelo publicado na revista Water. Os resultados do artigo vêm de repetições de cada cenário rodadas no NetLogo 7.0.4; uma rodada aqui mostra uma trajetória só."
---

**Como usar.** Escolha o cenário climático (`climate-scenario`) e o arranjo de governança (`governance-mode`), clique em `Setup` (o modelo baixa os dados dos municípios) e depois em `Go`. Cada passo é um ano, de 1985 a 2065. `efficiency-gain` e `rebound-share` testam um ganho de eficiência na irrigação e quanto dele volta como consumo; `initial-utilisation` e `hectares-per-farmer` ajustam quanto da água outorgada já é usada no início e o tamanho de cada propriedade. A interface do modelo está em inglês.

**O que está por trás.** Cada círculo da vista é um município, com as áreas de vegetação nativa, agricultura e cidade de 1985 segundo o MapBiomas e a vazão outorgada para irrigação segundo a ANA. Dentro dele, agricultores decidem quanto irrigar. A partir de 2018, parte deles adota bombas solares, numa curva de difusão de inovação; com a energia quase de graça, quem tem bomba solar irriga mais (efeito rebote). Quando a demanda passa de 80% da água disponível no município, a governança entra em ação:

- **fragmented:** corte fixo de metade da irrigação;
- **calibrated-cut:** corte só do necessário para voltar ao limite;
- **solar-gating:** novas bombas solares ficam suspensas nos municípios sob estresse;
- **integrated:** as duas regras juntas.

Nos cenários SSP2-4.5 e SSP5-8.5, o aquecimento cresce de 2025 a 2050 (até +1,4 °C e +2,1 °C) e reduz a água disponível em cerca de 4% por grau. A cidade avança sobre as áreas agrícolas todo ano, mais rápido onde a área urbana é maior e onde falta água.

**Os índices.** O índice de água é 1 menos o estresse hídrico depois das restrições, na média dos municípios que irrigam. O índice de alimento é a fração da irrigação pedida que de fato foi aplicada. O monitor *WEF Index* é a média dos dois, o índice composto água–alimento do artigo. O índice de energia mede a difusão das bombas solares em relação ao teto de 20% e aparece à parte, como motor do rebote.

**Dados.** Uso e cobertura da terra: MapBiomas Coleção 10.1, estatísticas municipais, licença CC BY-SA 4.0. Outorgas de uso da água: ANA (dados abertos). Aquecimento regional: IPCC AR6. O arquivo com as condições iniciais dos 36 municípios fica ao lado do modelo no repositório deste site e segue a licença do MapBiomas.

**Artigo.** Rossi, T. J. A.; Silvestrini, M. M.; Klapka, C. S.; Sarti, F. M. Modeling the Water–Food Composite Index in a Brazilian Peri-Urban Watershed: An Agent-Based Simulation Under Climate Change Scenarios. *Water*, 18(19), 2406, 2026.
