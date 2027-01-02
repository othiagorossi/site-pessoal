---
# BORRADOR para que Thiago lo revise: título, descripción, aviso y texto.
title: "Nexo agua–alimento en el Alto Tietê"
description: "Modelo basado en agentes de los 36 municipios de la cuenca del Alto Tietê: agricultores riegan, adoptan bombas solares y pierden tierra frente a la ciudad, bajo escenarios climáticos del IPCC y distintos arreglos de gobernanza del agua."
layout: "model"
date: 2027-01-02
label: "Modelo del artículo en Water"
netlogo: "https://raw.githubusercontent.com/othiagorossi/site-pessoal/main/content/modelos/water-food-nexus-alto-tiete/wef_nexus_watershed_alto_tiete.nlogox"
repository: "https://github.com/othiagorossi/wef-nexus-abm-br-watersheds-climate"
doi: "10.3390/w18192406"
notice: "Versión para navegador del modelo publicado en la revista Water. Los resultados del artículo provienen de repeticiones de cada escenario en NetLogo 7.0.4; una corrida aquí muestra una sola trayectoria."
---

**Cómo usarlo.** Elija el escenario climático (`climate-scenario`) y el arreglo de gobernanza (`governance-mode`), haga clic en `Setup` (el modelo descarga los datos municipales) y luego en `Go`. Cada paso es un año, de 1985 a 2065. `efficiency-gain` y `rebound-share` prueban una ganancia de eficiencia en el riego y cuánto de ella vuelve como consumo; `initial-utilisation` y `hectares-per-farmer` ajustan cuánto del agua otorgada ya se usa al inicio y el tamaño de cada finca. La interfaz del modelo está en inglés.

**Qué hay detrás.** Cada círculo de la vista es un municipio, con sus áreas de vegetación nativa, agricultura y ciudad de 1985 según MapBiomas y el caudal otorgado para riego según la ANA, la agencia de aguas de Brasil. Dentro de él, los agricultores deciden cuánto regar. Desde 2018, parte de ellos adopta bombas solares según una curva de difusión de innovaciones; con energía casi gratuita, quien tiene bomba solar riega más (efecto rebote). Cuando la demanda supera el 80% del agua disponible en el municipio, entra la gobernanza:

- **fragmented:** corte fijo de la mitad del riego;
- **calibrated-cut:** corte solo de lo necesario para volver al límite;
- **solar-gating:** las nuevas bombas solares quedan suspendidas en los municipios con estrés;
- **integrated:** las dos reglas juntas.

En los escenarios SSP2-4.5 y SSP5-8.5, el calentamiento crece de 2025 a 2050 (hasta +1,4 °C y +2,1 °C) y reduce el agua disponible en cerca de un 4% por grado. La ciudad avanza sobre las áreas agrícolas cada año, más rápido donde el área urbana es mayor y donde falta agua.

**Los índices.** El índice de agua es 1 menos el estrés hídrico después de las restricciones, en promedio en los municipios que riegan. El índice de alimento es la fracción del riego pedido que de hecho se aplicó. El monitor *WEF Index* es el promedio de los dos, el índice compuesto agua–alimento del artículo. El índice de energía mide la difusión de las bombas solares respecto al tope del 20% y aparece aparte, como motor del rebote.

**Datos.** Uso y cobertura del suelo: MapBiomas Colección 10.1, estadísticas municipales, licencia CC BY-SA 4.0. Permisos de uso del agua: ANA (datos abiertos). Calentamiento regional: IPCC AR6. El archivo con las condiciones iniciales de los 36 municipios está junto al modelo en el repositorio de este sitio y sigue la licencia de MapBiomas.

**Artículo.** Rossi, T. J. A.; Silvestrini, M. M.; Klapka, C. S.; Sarti, F. M. Modeling the Water–Food Composite Index in a Brazilian Peri-Urban Watershed: An Agent-Based Simulation Under Climate Change Scenarios. *Water*, 18(19), 2406, 2026.
