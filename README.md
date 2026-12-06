# Termómetro Perú

**ES** · [EN](#english)

Tablero en el navegador con seis series mensuales públicas del Banco Central de Reserva del Perú (BCRPData): resumen del último dato, explorador de hasta tres indicadores, comparación de periodos, correlaciones y descarga en CSV. Sin servidor: un script en Python descarga las series y escribe archivos JSON; la página solo los lee.

## Datos

| Indicador | Código BCRP | Unidad |
|---|---|---|
| Inflación mensual (IPC Lima Metropolitana) | PN01271PM | % mensual |
| Tipo de cambio interbancario venta | PN01206PM | S/ por US$ (promedio del mes) |
| Tasa de referencia del BCRP | PD04722MM | % |
| Reservas internacionales netas | PN00027MM | millones de US$ |
| Exportaciones totales | PN38714BM | millones de US$ (FOB) |
| Precio internacional del cobre | PN01652XM | US$ por libra (el BCRP publica centavos; se divide entre 100) |

Desde enero de 2010 hasta el último mes publicado. Fuente: <https://estadisticas.bcrp.gob.pe/estadisticas/series/>. El script comprueba que el título de cada serie siga siendo el esperado, marca los meses sin dato (no se interpolan), descarta valores fuera de rango y fechas duplicadas, y calcula de los datos los titulares y las anotaciones del resumen.

## Cómo ejecutarlo

```
python -m venv .venv
.venv\Scripts\pip install -e ".[dev]"
.venv\Scripts\python -m termometro update
.venv\Scripts\python -m http.server 8770
```

Abrir <http://127.0.0.1:8770/>. Parámetros de la URL: `?lang=es|en` y `?theme=light|dark`. Con Docker: `docker build -t termometro . && docker run -p 8080:8080 termometro`.

## Calidad

Verificado: 60 pruebas del script (97 % de cobertura) con respuestas simuladas, sin red; `ruff` y `bandit` limpios (se omite B310 porque el script solo abre direcciones `https` de una constante y lo comprueba); `gitleaks` sin hallazgos en el código y los datos; tres valores del último mes comparados a mano con la API del BCRP (inflación, tipo de cambio y cobre); recorrido en navegador real de las seis pantallas, claro y oscuro, español e inglés, a 1280 y 390 px, sin desborde horizontal ni errores de consola; descarga de CSV, foco con teclado y estado de error con «Reintentar»; imagen Docker construida y sirviendo la página y los datos como usuario no root.

No verificado: las cifras contra una fuente distinta de BCRPData; el CI en GitHub (no está subido).

## Límites

Seis series mensuales, no un retrato de la economía. Sin pronósticos ni recomendaciones de inversión. La correlación se calcula sobre variaciones anuales, que comparten meses entre sí y pueden mostrar relaciones más firmes de lo que son; correlación no es causalidad. Los datos se actualizan cuando corre el script, no en vivo.

## English

Browser dashboard built on six public monthly series from Peru's central bank (BCRPData): latest-data summary, an explorer for up to three indicators, period comparison, correlations and CSV download. No server: a Python script downloads the series and writes JSON files; the page only reads them.

**Data:** see the table above (BCRP series codes), January 2010 to the latest published month. The script checks each series title, marks missing months (never interpolated), drops out-of-range values and duplicate dates, and derives the summary headlines and chart annotations from the data.

**Run:** same commands as above; open <http://127.0.0.1:8770/>. URL parameters: `?lang=es|en`, `?theme=light|dark`.

**Verified:** 60 script tests (97 % coverage) with mocked responses; `ruff`, `bandit` and `gitleaks` clean; three latest-month values compared by hand with the BCRP API; real-browser walkthrough of all six screens, light/dark, Spanish/English, at 1280 and 390 px, with no horizontal overflow or console errors; CSV download, keyboard focus and the error state with retry; Docker image built and serving the page and data as a non-root user. **Not verified:** figures against any source other than BCRPData; CI on GitHub (not pushed).

**Limits:** six monthly series, not a portrait of the economy; no forecasts or investment advice; correlation is computed on annual changes that overlap, so it can look firmer than it is, and correlation is not causation; data refresh when the script runs, not live.
