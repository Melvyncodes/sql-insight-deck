# Kiln Ledger

A three-finding SQL deck for a fictional pottery studio. A **second** is a fired piece set aside for a visible flaw. Use the [interactive report](./index.html) to compare the number of seconds, the percentage of pieces affected and the most frequently recorded flaw. Choose April or May, move between findings, and expand the evidence drawer to see the exact SQL and its month parameter.

## What the records show

April has 25 seconds among 210 pieces. Mugs account for the largest sorting workload (12), while tiles have the highest second rate (8 of 40, or 20%). May has 19 seconds among 220 pieces. Bowls lead by both count (8) and rate (8 of 60, or 13.3%). Counts answer a staffing question. Rates account for how much was fired. A next investigation could compare tile crack patterns across kiln loads. The small fictional sample establishes no cause or real-world production trend.

## Reproduce the analysis

Use Python 3 with its included SQLite engine. From this folder run:

```sh
python build.py
python -m unittest -v
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. The builder creates a temporary in-memory database from [twelve inspection rows](./inspections.sql), binds each month to [three SQL queries](./queries/) and writes the rows and query text to report.json. Each row represents one product form in one load. A second receives one primary flaw, so the two flaw counts can be added. The rate query divides group totals before rounding. Alphabetical ordering resolves chart order for equal results and the heading names all tied leaders at the displayed precision. Count bars scale to the displayed maximum, while rate bars use a fixed 100% scale. Each bar has a numeric label.

Pages serves the saved results. Changing a month selects a slice of that file. To change the data, edit the fixture and rebuild locally. Tests cover snapshot freshness, count/rate ranking, weighted rates, issue reconciliation across months and invalid counts. No installation, account or hosted database is required.

## Visual references

The UK Office for National Statistics uses Ocean blue for single-series charts. Each finding uses that single mark colour (#206095) with direct labels and a question as its title. The design system publishes Grey 5 (#f5f5f6), White (#ffffff), Black (#222222), Night blue (#003c57) and Spring green (#a8bd3a). They supply the canvas, chart surface, text, masthead and masthead rule respectively. [ONS chart guidance](https://service-manual.ons.gov.uk/data-visualisation/colours/using-colours-in-charts) · [ONS palette](https://service-manual.ons.gov.uk/design-system/foundations/colours)

The body uses the published ONS system stack, starting with locally installed Open Sans and falling back through Helvetica Neue, Helvetica and Arial. Georgia adds a contrasting title face for the studio report. The single-page sequence and evidence drawer give each analytical question its own reading space. [ONS typography](https://service-manual.ons.gov.uk/design-system/foundations/typography)
