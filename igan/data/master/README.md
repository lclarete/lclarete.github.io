# US IgA nephropathy | 11 December 2026

Open igan.duckdb from the download or import the CSV tables with identifiers as text. The database has 28 tables. The main observations table and forecast-observations.csv contain the same rows. The category extracts repeat those rows for convenience. Join source_id to sources. Blank publication dates are unknown. Dates for government releases can be revision dates. The hashes refer to the source bytes examined, including uploaded ZIP containers where applicable. A screened filing was checked for relevant terms and may contain no usable metrics.

## Counting rules

* The total table adds published national Part D, national Medicaid and NY commercial dispensing records for each matching brand and period. Use either the component rows or this total. NY Medicaid and Medicare rows and manufacturer measures are excluded from the sum. These aggregate files do not support claim-level or patient-level deduplication across payer sources. The public_market_total table contains the sum for every matching period with both public counts. Rows marked Published subtotal retain the published portion when Medicaid cells are suppressed or missing. Year-over-year changes in the total require matching source coverage.

* H1 2026 covers January through June. CMS reports year-to-date totals here. A standalone Q2 or unique beneficiaries across periods cannot be inferred. Dosage units are absent from the interim file.
* Public events add Part D claims and SDUD prescriptions in matching complete periods. The result is an administrative volume with no person-level linkage. The two programs may overlap. Never combine this with company figures or infer a private residual.
* Use only XX for national SDUD counts. State rows and XX overlap. FFSU and MCOU identify program channels. A suppressed cell has no numeric value. Medicaid July vintage and legacy audit are for reconciliation only. A chart subtotal marked ≥ excludes suppressed cells. The public composite includes the known portion when Medicare and Medicaid both have published values.
* In NY APD, sum commercial fills only in NDC detail. Sparsentan members come from the overlapping ingredient summary. Budesonide as an ingredient does not identify Tarpeyo. Never sum members across strengths.
* Drug claims lack indication. Fabhalta spans PNH, IgAN and C3G. US sales from Novartis regional exhibits cover all indications. Filspari expanded into FSGS on 13 April 2026. Sales have separate currency and geography fields. Fiscal periods can overlap calendar periods. Do not sum sales across currencies or frequencies.
* Forms, enrollments and treatment initiations are distinct. Tarpeyo quarter sums are 1040 in 2022 and 1752 in 2023 versus 1039 and 1753 reported annually. Use reported annual values for the annual chart. Rounding, thresholds and conversion exclusions appear in notes. Trutakna snapshots overlap.
* In Medicaid enrollment, use the updated record where present for each state-month. Keep preliminary status otherwise. Do not append the prior enrollment series without aligning definitions. Medicare prescription drug beneficiaries are a subset of Medicare beneficiaries.
* USRDS A.7 covers 2017–2021 combined and B.7 covers 2021. HCUP NIS counts discharges and N02.B codes first apply in October 2023. No isolated IgAN series was extracted from the CKD expenditure or prevalence workbooks. Cohorts are not national treatment counts. Optum categories with known CKD stage use the measured subset.

## Remaining gaps

The industry disclosures table includes evidence on payer access, first treated FSGS patients and paid TRUTAKNA claims. The disclosures leave treated-patient counts unknown.

The search covered indexed filings, releases, selected presentations and public transcripts. Calliditas filings end in 2024. Asahi reports fiscal sales. Otsuka product revenue was extracted from Q1, H1 and nine-month disclosures in JPY. Product revenue is shown with the filing's scope and geographic limitations. A complete quarterly series for active patients, treated starts, payer mix, refills, discontinuation, authorization rates and conversion is unavailable. The events table distinguishes effective dates and disclosures. Exact first commercial shipment dates remain incomplete. The Medicaid crossover describes aggregate volumes only.

No equivalent public brand-level commercial extract was validated for MA, CO, OR, WA, MD, VA, UT, ME, NH or VT. MA extract specifications and formulary documents contain no claim counts. Later USRDS and HCUP workbooks were not validated. No predictive model was fitted.

The filspari_quarters table links each quarter to the Travere results exhibit and its SEC periodic report. The edgar_audit table lists full-text search results reviewed for each keyword, including third-party references for Voyxact. Term matches include clinical and regulatory passages. See the observations and industry disclosures tables for validated metrics.

Company investor presentations supplement the SEC filings. The manufacturer adoption table includes Novartis coverage, persistence and new-to-brand prescription shares. The Otsuka earnings-call transcript supplies the early Voyxact start-form count. Voyxact standalone second- and third-quarter revenue rows are calculated from cumulative company reports.

The treatment_starts_evidence table records what was observed in selected cohorts, chart audits and commercial disclosures. First paid claim in a database defines the study's index and may differ from first-ever use. Recruitment windows and analysis cuts can overlap. Keep these data out of national dispensing and manufacturer enrollment totals.
