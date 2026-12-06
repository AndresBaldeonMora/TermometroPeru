from dataclasses import dataclass

API_BASE = "https://estadisticas.bcrp.gob.pe/estadisticas/series/api"
SOURCE_URL = "https://estadisticas.bcrp.gob.pe/estadisticas/series/"
START = "2010-01"


@dataclass(frozen=True)
class Indicator:
    id: str
    code: str
    name: str
    short: str
    unit: str
    group: str
    decimals: int
    kind: str
    bcrp_title_contains: str
    low: float
    high: float
    scale: float = 1.0
    aggregation_es: str = ""
    aggregation_en: str = ""
    conversion_es: str = ""
    conversion_en: str = ""


INDICATORS = (
    Indicator(
        id="ipc_var",
        code="PN01271PM",
        name="Inflación mensual (IPC Lima Metropolitana)",
        short="IPC",
        unit="% mensual",
        group="Precios",
        decimals=2,
        kind="pct_monthly",
        bcrp_title_contains="var% mensual",
        low=-3.0,
        high=6.0,
        aggregation_es="Serie mensual del BCRP: variación porcentual del índice de precios.",
        aggregation_en="Monthly BCRP series: percentage change of the price index.",
    ),
    Indicator(
        id="tc",
        code="PN01206PM",
        name="Tipo de cambio interbancario venta",
        short="Tipo de cambio",
        unit="S/ por US$",
        group="Cambio",
        decimals=3,
        kind="level",
        bcrp_title_contains="Interbancario - Venta",
        low=1.0,
        high=10.0,
        aggregation_es="Promedio del mes, no el valor de cierre.",
        aggregation_en="Monthly average, not the month-end value.",
    ),
    Indicator(
        id="tasa_ref",
        code="PD04722MM",
        name="Tasa de referencia del BCRP",
        short="Tasa de referencia",
        unit="%",
        group="Dinero",
        decimals=2,
        kind="rate",
        bcrp_title_contains="Tasa de Referencia de la Política Monetaria",
        low=0.0,
        high=20.0,
        aggregation_es="Serie mensual publicada por el BCRP.",
        aggregation_en="Monthly series published by the BCRP.",
    ),
    Indicator(
        id="rin",
        code="PN00027MM",
        name="Reservas internacionales netas",
        short="Reservas internacionales netas",
        unit="millones de US$",
        group="Externo",
        decimals=0,
        kind="level",
        bcrp_title_contains="Reservas Internacionales Netas",
        low=0.0,
        high=300000.0,
        aggregation_es="Serie mensual publicada por el BCRP.",
        aggregation_en="Monthly series published by the BCRP.",
    ),
    Indicator(
        id="expo",
        code="PN38714BM",
        name="Exportaciones totales",
        short="Exportaciones",
        unit="millones de US$",
        group="Externo",
        decimals=0,
        kind="level",
        bcrp_title_contains="Exportaciones",
        low=0.0,
        high=50000.0,
        aggregation_es="Valor FOB mensual de la balanza comercial.",
        aggregation_en="Monthly FOB value from the trade balance.",
    ),
    Indicator(
        id="cobre",
        code="PN01652XM",
        name="Precio internacional del cobre",
        short="Cobre",
        unit="US$ por libra",
        group="Externo",
        decimals=2,
        kind="level",
        bcrp_title_contains="Cobre - LME",
        low=0.5,
        high=15.0,
        scale=0.01,
        aggregation_es="Promedio del mes de la cotización LME.",
        aggregation_en="Monthly average of the LME quote.",
        conversion_es="El BCRP publica centavos de US$ por libra; se divide entre 100.",
        conversion_en="The BCRP publishes US cents per pound; divided by 100.",
    ),
)
