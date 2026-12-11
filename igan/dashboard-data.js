window.iganDashboardData = {
  sources: {
    usrds: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10818081/',
    usrdsProfile: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10818081/pdf/#page=6',
    optum: 'https://ars.els-cdn.com/content/image/1-s2.0-S2590059523001115-mmc1.pdf',
    optumArticle: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10457441/',
    ali: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11659967/#T2',
    prevalence: 'https://pubmed.ncbi.nlm.nih.gov/39559835/',
    curegn: 'https://repository.niddk.nih.gov/study/171',
    cmsResearch: 'https://www.cms.gov/data-research/cms-data/data-available-researchers',
    taf: 'https://www.medicaid.gov/medicaid/data-systems/macbis/medicaid-chip-research-files/transformed-medicaid-statistical-information-system-t-msis-analytic-files-taf',
    komodo: 'https://knowledge.komodohealth.com/hubfs/2025/PDFs/Komodo_HEOR_RWE_Consulting_Services.pdf',
    biopsy: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10496075/',
    arkanaSupplement: 'https://ars.els-cdn.com/content/image/1-s2.0-S2468024923013621-mmc1.pdf',
    picnic: 'https://www.ispor.org/docs/default-source/intl2024/ispor2024abnereph234poster139702-pdf.pdf',
    sentinel: 'https://www.sentinelinitiative.org/sites/default/files/documents/Sentinel_Report_cder_mpl1r_wp192_v1.0.pdf#page=9',
    sentinelExpanded: 'https://www.sentinelinitiative.org/sites/default/files/documents/Sentinel_report_cder_mpl1r_wp204_v1.0.pdf#page=11',
    cureCkd: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11978333/',
    komodoNorstella: 'https://link.springer.com/content/pdf/10.1007/s44531-026-00004-4.pdf#page=5',
    usrdsHistorical: 'https://doi.org/10.1093/ndt/gfv386',
    cedarsSinai: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12664044/',
    kaiserSouthernCalifornia: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13252823/',
    kaiserNorthernCalifornia: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13099337/',
    uncBiopsy: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5383393/',
    usrdsIncident: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4491300/',
    usrdsTransplant: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5280017/',
    komodoBiopsy: 'https://www.ispor.org/conferences-education/conferences/past-conferences/ispor-2026/program/program/presentation/ispor-2026/poster-session-2-4/real-world-rw-disease-progression-and-healthcare-resource-utilization-hcru-among-patients-with-iga-nephropathy-igan-in-the-united-states-us',
    sdud: 'https://data.medicaid.gov/dataset/158a1baa-5506-400a-8ec3-97756f0b0536',
    partD: 'https://data.cms.gov/summary-statistics-on-use-and-payments/medicare-medicaid-spending-by-drug/medicare-part-d-spending-by-drug',
    partB: 'https://data.cms.gov/provider-summary-by-type-of-service/medicare-physician-other-practitioners/medicare-physician-other-practitioners-by-geography-and-service',
    kdigo: 'https://kdigo.org/guidelines/iga-nephropathy/'
  },
  medicareServices: [
    ['Inpatient', '#3b70b8'], ['Outpatient', '#319795'], ['Other medical', '#9468bd'],
    ['Home health', '#5e7a9b'], ['Skilled nursing group', '#dbe27e'],
    ['Emergency department', '#dc777f'], ['Hospice', '#9ab350'], ['Pharmacy', '#ecac54']
  ],
  // Table 4. Total and medical subtotal followed by the eight components above.
  medicare: [
    ['All Medicare coverage', [
      ['Overall',1696,6293,6056,2592,2206,998,140,71,46,3,237],
      ['In-center hemodialysis',862,7779,7513,3487,2463,1245,117,129,67,5,266],
      ['Peritoneal dialysis',331,4033,3845,603,2311,864,49,0,17,0,188],
      ['Other / mixed dialysis',226,6047,5850,1933,2617,1121,99,38,42,0,197],
      ['Kidney transplant',277,4569,4332,2723,944,289,355,2,19,0,237]
    ], [['Outpatient',1656,97.6],['Hospital admission',1261,74.4],['Emergency department',1142,67.3],['Home health',916,54],['Skilled nursing facility',223,13.1],['Hospice',33,1.9]]],
    ['Full year of Medicare coverage', [
      ['Overall',1510,5284,5040,1666,2215,950,140,35,32,2,244],
      ['In-center hemodialysis',691,6087,5801,1801,2556,1213,113,72,42,4,286],
      ['Peritoneal dialysis',327,3878,3689,443,2325,861,43,0,16,0,190],
      ['Other / mixed dialysis',215,5761,5563,1734,2593,1090,96,11,40,0,198],
      ['Kidney transplant',277,4569,4332,2723,944,289,355,2,19,0,237]
    ], [['Outpatient',1482,98.2],['Hospital admission',1091,72.3],['Emergency department',972,64.4],['Home health',816,54],['Skilled nursing facility',144,9.5],['Hospice',null,null]]]
  ],
  // Optum Supplement S1–S4. Component figures use service users.
  optum: [
    ['CKD stage', [
      ['Stage 1',104,2111,3152,976,112,443,22,99,36,93],
      ['Stage 2',108,1465,886,658,95,671,18,105,42,101],
      ['Stage 3',167,3388,3722,1556,117,641,53,164,74,158],
      ['Stage 4',77,5373,3828,2957,337,951,29,76,31,71],
      ['Stage 5 / kidney failure',128,10703,2914,7675,138,1307,78,124,82,121]
    ]],
    ['Baseline proteinuria', [
      ['<1 g/day',71,1457,1977,682,74,454,12,69,25,68],
      ['≥1 g/day',96,3732,2223,1848,91,1197,31,93,38,89]
    ]]
  ],
  optumCostGeography: [['Northeast',208],['Midwest',326],['South',124],['West',121],['Other or unknown',34]],
  // 2024 CMS national file. Representative billing settings, not combined across settings.
  partB: [
    ['99214','Established-patient office or outpatient visit','Nonfacility',95439230.1,119.71,83.75],
    ['80069','Renal function blood panel','Nonfacility',1097992,8.48,8.48],
    ['82570','Creatinine test','Nonfacility',5536279,5.06,5.06],
    ['84156','Total urine protein test','Nonfacility',1374676,3.59,3.59],
    ['76942','Ultrasound guidance for needle placement','Facility',287271,29.28,22.97],
    ['50200','Kidney needle biopsy','Facility',30237,118.54,91.92],
    ['90935','Hemodialysis with physician evaluation','Facility',462205,68.70,54.38],
    ['90937','Hemodialysis with repeated evaluation','Facility',23978,102.32,81.18],
    ['50360','Donor kidney transplant surgery','Facility',11754,1922.56,1536.12],
    ['50365','Kidney removal and donor kidney transplant','Facility',102,2350.05,1879.57]
  ],
  cohorts: [
    {id:'optum', name:'Optum Market Clarity · 9,984', period:'2007–2021 · U.S. electronic health records', n:9984, source:'optumArticle',
      mapTitle:'Optum Market Clarity', citation:'Lerma et al., Table 1',
      age:[['Under 18',802],['18–45',4106],['46–65',3848],['Over 65',1224],['Unknown',4]],
      sex:[['Female',4271],['Male',5707],['Unknown',6]],
      race:[['White',7401],['Asian',958],['Black',481],['Other or unknown',1144]],
      ethnicity:[['Hispanic',815],['Not Hispanic',8228],['Unknown',941]],
      insurance:[['Commercial',5726],['Medicare',2235],['Medicaid',1372],['Other payer',236],['Uninsured',254],['Unknown',161]],
      regions:[1670,4523,1748,1626], other:['Other or unknown',417],
      note:'Patients were identified from repeated IgAN mentions in clinical notes. Biopsy data were limited. Midwest patients account for 45.3% of this dataset, and these distributions describe the Optum cohort.'},
    {
      id: 'arkana',
      name: 'Arkana Laboratories · 4,375',
      period: 'January 2016–May 2020 · U.S. adults with biopsy-confirmed IgAN',
      n: 4375,
      source: 'biopsy',
      citation: 'Caster et al., Table 1',
      note: 'The cohort includes adults whose kidney biopsies were processed by Arkana Laboratories. Patients with a prior kidney transplant were excluded. Median age was 46 years (IQR 34–60).',
      age: [['18–44',1995],['45–64',1566],['65+',814]],
      ageStats: [['Median age','46 years'],['Interquartile range','34–60 years']],
      sex: [['Male',2742],['Female',1633]],
      race: [['White',2172],['Black',225],['Hispanic',230],['Asian',247],['Other',124],['Unknown',1377]],
      coverage: 'AL AK AZ AR CA CO CT FL GA HI ID IL IN IA KS KY LA ME MD MI MN MS MO MT NE NV NJ NM NY NC OH OK OR PA RI SC TN TX UT VA WA WV WI',
      clinical: {
        egfr: { n: 3828, median: 35.3 },
        ckd: [['Stage 1',491],['Stage 2',481],['Stage 3a',481],['Stage 3b',769],['Stage 4',865],['Stage 5',741]],
        proteinuria: { n: 2280, median: 3.0, bands: [['Below 1 g/day',343],['1 to less than 3.5 g/day',919],['3.5 g/day or higher',1018]] },
        findings: [['Hypertension',2852,3230],['Hematuria',2761,2958]]
      }
    },
    {id:'pathologist-survey', name:'Biopsy-confirmed patient charts · 378', period:'2021 pathologist survey', n:378, source:'ali', citation:'DeCongelio et al., Table 2',
      age:[['Under 18',28],['18–24',47],['25–34',65],['35–44',81],['45–54',60],['55+',97]],
      sex:[['Male',238],['Female',136],['Other',4]],
      race:[['White',159],['Black',73],['Asian',59],['Hispanic / Latino',47],['American Indian',8],['Other',3],['Unknown',37]],
      regions:[124,78,105,71], note:'Convenience sample of biopsy-confirmed patient charts supplied by pathologists. Race and ethnicity allowed multiple selections.'},
    {id:'optum-linked-claims', name:'Optum linked-claims cost cohort · 813', period:'2007–2020 identification · adult claims cohort', n:813, source:'optumArticle', citation:'Lerma et al., Table 1',
      age:[['18–45',350],['46–65',393],['Over 65',70]],
      ethnicity:[['Hispanic',57]],
      sex:[['Female',303],['Male',510]],
      race:[['White',609],['Asian',82],['Black',32],['Other or unknown',90]],
      regions:[208,326,124,121], other:['Other or unknown',34], note:'Parent cohort for the costs dashboard. Insurance at baseline included commercial coverage (554), Medicare (146) and Medicaid (92). Hispanic ethnicity was reported separately (57).'},
    {id:'sentinel-original', name:'FDA Sentinel claims cohort · 7,568', period:'2016–2019 · claims algorithm, Definition B', n:7568, source:'sentinel', citation:'FDA Sentinel, Table 1',
      age:[['0–19',222],['20–29',410],['30–39',670],['40–49',966],['50–59',1214],['60–69',1843],['70+',2243]],
      sex:[['Female',3435],['Male',4133]],
      race:[['White',3680],['Black',1254],['Asian',194],['AI/AN or NH/PI',59],['Unknown',2381]],
      ethnicity:[['Hispanic origin',278]],
      regions:[1424,1422,3150,1528], other:['Other region',44], note:'Claims-based case definition using codes predating dedicated IgAN codes. It can include misclassified patients. Hispanic origin was reported separately (278).'},
    {
      id:'sentinel-expanded', name:'FDA Sentinel expanded · 13,239', mapTitle:'FDA Sentinel expanded',
      period:'October 2016–October 2020 · U.S. administrative claims',
      n:13239, source:'sentinelExpanded', citation:'FDA Sentinel, Table 1c',
      note:'Included two diagnosis claims or a biopsy followed by a diagnosis claim, with one year of prior enrollment. The expanded code list predates dedicated IgAN codes and may capture other diagnoses. It overlaps in time and source with the earlier Sentinel analysis.',
      age:[['0–19',470],['20–29',729],['30–39',1021],['40–49',1502],['50–59',2010],['60–69',3291],['70+',4216]],
      ageCaption:'Age at the qualifying episode, using 13,239 episodes.',
      sex:[['Female',6188],['Male',7051]],
      race:[['White',6850],['Black or African American',1880],['Asian',352],['AI/AN or NH/PI',115],['Unknown',4042]],
      ethnicity:[['Hispanic origin',470]],
      regions:[2466,2726,5413,2573], other:['Other region',61], geoUnit:'episodes',
      charts:[{
        title:'Conditions recorded in the 183 days before the qualifying episode',
        rows:[['Chronic kidney disease',13113],['Hypertension',11457],['Acute kidney injury',4321],['Diabetes',4179]],
        caption:'Share of 13,239 episodes.'
      }]
    },
    {
      id:'cure-ckd', name:'CURE-CKD · Providence and UCLA · 2,571',
      period:'2016–2022 · U.S. electronic health records',
      n:2571, source:'cureCkd', citation:'Tuttle et al., Table 1',
      note:'Adults from Providence and UCLA Health with coded IgAN. The study excluded baseline kidney failure and missing eGFR. The table reports health system affiliation and does not publish patients’ region or state of residence.',
      age:[['18–39',461],['40–59',870],['60–79',978],['80+',262]],
      ageStats:[['Mean age at baseline','58 years'],['Standard deviation','18 years']],
      sex:[['Women',1277],['Men',1294]],
      race:[['White',1669],['Asian',325],['Hispanic or Latino',99],['Black',83],['American Indian or Alaska Native',33],['Native Hawaiian or Pacific Islander',18],['Other or missing',344]],
      insurance:[['Commercial',1354],['Medicare',929],['Medicaid',236],['Unknown',51]],
      insuranceTitle:'Primary health insurance',
      insuranceCaption:'Counts follow the published table. The reported categories account for 2,570 of 2,571 patients.',
      clinicalSummary:[['Mean eGFR at baseline','78 ± 27 mL/min/1.73 m²'],['Median UACR · n=669','166 mg/g (IQR 25–795)'],['Median UPCR · n=669','0.7 g/g (IQR 0.2–1.8)']],
      careUse:{hospitalizations:646,medianOutpatientVisits:15,outpatientIqr:'7–29'},
      charts:[
        {title:'Health system', rows:[['Providence',1905],['UCLA Health',666]], caption:'Share of the cohort by treating health system.'},
        {title:'Clinical profile at baseline', rows:[['Hypertension',1919],['Diabetes',708],['Urine albumin or protein measurement available',669]], caption:'Mean eGFR was 78 mL/min/1.73 m² at baseline.'},
        {title:'Medication use', rows:[['ACE inhibitor or ARB',1250],['Corticosteroids',1006],['Other immunomodulators',77],['SGLT2 inhibitors',42]]},
        {title:'MAKE-36 kidney outcome at 3 years', rates:[['Composite outcome',22,536]], caption:'536 of 2,571 patients met the MAKE-36 outcome by 3 years (reported as 22%).'},
        {title:'MAKE-36 components among patients with an event', rates:[['≥40% eGFR decline',61,327],['eGFR <15 / kidney failure',20,108],['Dialysis',4,23],['Kidney transplant',3,17],['All-cause death',11,61]], caption:'Published component percentages and counts among 536 patients who experienced a MAKE. Components follow the publication’s outcome definitions.'},
        {title:'Adjusted predictors of MAKE outcome', values:[['Baseline hospitalization',2.59,'95% CI 2.14–3.12'],['Other immunomodulators',1.59,'95% CI 1.09–2.30'],['Noncommercial insurance',1.46,'95% CI 1.19–1.80'],['Diabetes',1.30,'95% CI 1.07–1.57'],['Lower eGFR, per 10 mL/min/1.73 m²',1.28,'95% CI 1.24–1.33'],['ACE inhibitor or ARB',1.26,'95% CI 1.04–1.53'],['Outpatient visits',1.01,'95% CI 1.00–1.03']], caption:'Adjusted hazard ratios from the full-cohort Cox model. Values above 1 indicate higher hazard. Hospitalization was reported for 646 patients; median outpatient encounters were 15 (IQR 7–29) in the 12-month baseline.'}
      ]
    },
    {
      id:'komodo-norstella', name:'Komodo + Norstella · 1,820', mapTitle:'Komodo + Norstella',
      period:'January 2016–January 2026 · U.S. claims linked to electronic medical records',
      n:1820, source:'komodoNorstella', citation:'Shah et al., Tables 1 and 2',
      note:'Adults with documented IgAN and at least three proteinuria measurements. The study excluded kidney failure before the index date. Region of residence and payer were recorded at the index date.',
      age:[['18–24',118],['25–34',311],['35–44',421],['45–54',404],['55–64',308],['65–74',173],['75–84',80],['85+',5]],
      ageCaption:'Age at first recorded IgAN diagnosis, among 1,820 adults.',
      ageStats:[['Median age at diagnosis','46.8 years'],['Mean age','46.8 years'],['Standard deviation','15.3 years']],
      sex:[['Male',935],['Female',875],['Unknown',10]],
      race:[['White',950],['Asian or Pacific Islander',450],['Hispanic or Latino',160],['Black or African American',93],['Other',58]],
      raceN:1711,
      clinicalSummary:[['Mean baseline Charlson score','1.0 ± 1.2'],['Median Charlson score','1.0'],['Mean follow-up','33.2 months'],['Deaths during follow-up','10 (0.5%)']],
      insurance:[['Commercial',985],['Medicare',214],['Medicaid',86],['Unknown',535]],
      insuranceTitle:'Insurance at the index date',
      regions:[467,141,559,653],
      charts:[
        {title:'Baseline time-averaged proteinuria', rows:[['Below 0.5 g/day',979],['0.5 to less than 1.0 g/day',499],['1.0 to less than 1.5 g/day',178],['1.5 g/day or higher',164]], caption:'All 1,820 patients are represented. Source categories are <0.5, 0.5–1.0, 1.0–1.5, and ≥1.5 g/day.'},
        {title:'Recorded clinical characteristics', rows:[['Hematuria',1104],['Hypertension',1004],['Diabetes',333]], caption:'Mean eGFR was 64.4 mL/min/1.73 m² among 1,506 patients with measurements.'},
        {title:'Selected medications recorded at baseline', rows:[['ACE inhibitors',507],['ARBs',445],['Statins',410],['Diuretics',233],['SGLT2 inhibitors',118],['GLP-1 receptor agonists',53],['Mineralocorticoid receptor antagonists',50],['Tarpeyo',20],['Budesonide without Tarpeyo',16],['Filspari',8]], caption:'Medication records from the six months before the index date.'},
        {title:'Adjusted kidney failure risk by time-averaged proteinuria', values:[['0.5–<1.0 vs <0.5 g/day',1.83,'95% CI 1.38–2.41'],['1.0–<1.5 vs <0.5 g/day',2.16,'95% CI 1.44–3.22'],['≥1.5 vs <0.5 g/day',3.14,'95% CI 2.16–4.56']], caption:'Adjusted hazard ratios. Reference group: time-averaged proteinuria <0.5 g/day.'},
        {title:'Predicted kidney failure by time-averaged proteinuria · 36 months', rates:[['<0.5 g/day',9.5],['0.5–<1.0 g/day',16.7],['1.0–<1.5 g/day',19.4],['≥1.5 g/day',27.0]], caption:'Adjusted predicted cumulative incidence at 36 months.'},
        {title:'Predicted kidney failure by time-averaged proteinuria · 84 months', rates:[['<0.5 g/day',22.2],['0.5–<1.0 g/day',36.8],['1.0–<1.5 g/day',41.8],['≥1.5 g/day',54.6]], caption:'Adjusted predicted cumulative incidence at 84 months.'}
      ]
    },
    {
      id:'usrds-historical', name:'USRDS historical kidney failure · 12,178',
      period:'1996–2011 · U.S. kidney failure treatment initiation',
      n:12178, source:'usrdsHistorical', citation:'Plantinga et al., Table 1',
      note:'Patients entering dialysis or receiving a first kidney transplant for kidney failure attributed to IgAN. The publication includes historical neighborhood indicators. The main IgAN table does not publish regional patient counts.',
      ageStats:[['Mean age at treatment initiation','44.1 years'],['Standard deviation','14.2 years']],
      sex:[['Male',8235],['Female, by difference',3943]],
      race:[['White',9144],['Asian',1851],['Black',823],['Other',360]],
      raceTitle:'Race, as recorded',
      charts:[
        {title:'Insurance payer at treatment initiation', rates:[['Employer group',54.2,6547],['Other',18.5,2232],['Medicare',16.3,1968],['Medicaid',13.6,1644],['Veterans',1.5,178]], caption:'Published counts and percentages. Reported insurance percentages sum to more than 100%.'},
        {title:'Employment and ethnicity at treatment initiation', rates:[['Employed',42.8,5176],['Hispanic ethnicity',13.0,1527]], caption:'Published counts and percentages for each available measure.'},
        {title:'Kidney failure treatment modality', rates:[['Hemodialysis',69.8,8390],['Peritoneal dialysis',17.5,2107],['Kidney transplant',12.5,1523]], caption:'Published counts cover 12,020 of the 12,178 patients; modality was unreported for 158.'}
      ],
      clinicalRates:[['Hypertension',79.8],['Diabetes',8.8],['Congestive heart failure',7.0],['Coronary artery disease',5.6],['Stroke',2.1],['COPD',2.4],['Smoking',4.9],['Cancer',2.3]],
      neighborhood:[['Below the poverty line',11.7],['Less than high school',19.5],['Unemployment',5.8]],
      neighborhoodIncome:45741
    },
    {id:'picnichealth', name:'PicnicHealth participants · 165', period:'2022–2023 · enrolled participants', n:165, source:'picnic', citation:'PicnicHealth, 2024 poster',
      ageStats:[['Median age at diagnosis','37 years'],['Interquartile range','29–48 years']], ethnicity:[['Hispanic ethnicity',21]],
      sex:[['Female',92],['Male',73]], race:[['White',122],['Asian',14],['Black',11],['American Indian / Alaska Native',2],['Multiple races',6],['Unknown',10]],
      regions:[25,30,75,33], other:['Unknown region',2], note:'Volunteer cohort with confirmed IgAN in medical records and a nephrology visit. Median age at diagnosis was 37 (IQR 29–48). Age bands were unavailable. Hispanic ethnicity was reported separately (21).'},
    {
      id:'cedars-sinai', name:'Cedars-Sinai · 5,719', n:5719,
      period:'1993–2022 · Southwestern U.S. kidney biopsy referrals', source:'cedarsSinai', citation:'Takahashi et al., Tables 2–3 and Figure 2',
      note:'Native kidney biopsies referred to Cedars-Sinai. Figure 2 plots age distributions; Table 3 reports the mean and standard deviation for IgAN. The referral registry was concentrated in Southern California.',
      studyArea:{states:'CA',label:'Referral center · California'},
      ageStats:[['Mean age at biopsy','43.0 years'],['Standard deviation','17.1 years']],
      sex:[['Male',3321],['Female',2398]],
      race:[['White',2749],['Black',238],['Latino',1087],['Asian',1258],['Other',387]]
    },
    {
      id:'kaiser-southern-california', name:'Kaiser Southern California · 612', n:612,
      period:'2000–2021 · adults with biopsy-confirmed primary IgAN', source:'kaiserSouthernCalifornia', citation:'Cannizzaro et al., Table 1',
      note:'Adults with primary IgAN and CKD stages G1–G4 at biopsy in Kaiser Permanente Southern California.',
      studyArea:{states:'CA',label:'Health system · Southern California'},
      age:[['18–29',90],['30–44',229],['45–64',221],['65+',72]],
      sex:[['Female',292],['Male',320]],
      race:[['Asian/Pacific Islander',189],['Black',20],['Hispanic',243],['White',145],['Other or unknown',15]],
      clinicalSummary:[['Median eGFR at baseline','53.6 mL/min/1.73 m² (IQR 36.5–79.1)']],
      charts:[
        {title:'Clinical profile at baseline',rows:[['Hypertension',391],['Diabetes',81],['Hematuria',306]]},
        {title:'Baseline UPCR',rows:[['Below 0.5 g/g',79],['0.5 to less than 1 g/g',75],['1–2 g/g',173],['Above 2 g/g',252],['Unknown',33]]},
        {title:'CKD stage at biopsy',rows:[['Stage 1',110],['Stage 2',152],['Stage 3',258],['Stage 4',92]]}
      ]
    },
    {
      id:'kaiser-northern-california', name:'Kaiser Northern California · 1,651', n:1651,
      period:'2010–2020 · adults with biopsy-confirmed IgAN', source:'kaiserNorthernCalifornia', citation:'Go et al., Table 1, full IgAN cohort',
      note:'Adult Kaiser Permanente Northern California members. Table 1 also reports a smaller matched IgAN subgroup of 1,267; the profile uses the full cohort.',
      studyArea:{states:'CA',label:'Health system · Northern California'},
      ageStats:[['Median age','40.8 years'],['Interquartile range','31.6–52.6 years']],
      sex:[['Female',790],['Male',861]],
      race:[['American Indian or Alaska Native',5],['Asian American or Pacific Islander',677],['Black or African American',55],['Multiple races',94],['White',533],['Unknown',287]],
      ethnicity:[['Hispanic ethnicity',302]],
      charts:[{title:'Clinical profile at baseline',rows:[['Hypertension',702],['Diabetes',158]]}]
    },
    {
      id:'unc-biopsy', name:'UNC Nephropathology · 2,191', n:2191,
      period:'1986–2015 · Southeastern U.S. kidney biopsy referrals', source:'uncBiopsy', citation:'O’Shaughnessy et al., Table 3',
      note:'UNC referrals came predominantly from North Carolina and neighboring states. The race and ethnicity denominator is 1,846 records with reported values.',
      studyArea:{states:'NC VA WV TN SC GA',label:'Referral area · Southeast'},
      ageStats:[['Mean age at biopsy','40.7 years'],['Standard deviation','17.4 years']],
      sex:[['Male',1383],['Female',808]],
      race:[['White',1504],['Black',157],['Latino',76],['Asian',72],['Other',37]], raceN:1846
    },
    {
      id:'usrds-incident', name:'USRDS kidney failure onset · 13,012', n:13012,
      period:'1996–2011 · U.S. kidney failure treatment initiation', source:'usrdsIncident', citation:'O’Shaughnessy et al., Table 1',
      note:'Incident treated kidney failure attributed to IgAN. This study overlaps with the historical USRDS analysis of 12,178 patients. Profile percentages are reported directly in Table 1.',
      demographicsAsRates:true,
      ageStats:[['Median age at treatment initiation','44 years'],['Interquartile range','33–57 years']],
      sex:[['Male',67.6],['Female',32.4]],
      race:[['White',75.1],['Black',6.6],['Asian',15.4],['Other',2.9]],
      ethnicity:[['Hispanic ethnicity',12.4]],
      regionRates:[19.6,23.0,30.3,26.6], other:['Missing region',0.5],
      singlePayer:['Medicaid',13.4],
      clinicalRates:[['Hypertension',79.1],['Diabetes',9.3]]
    },
    {
      id:'usrds-transplant', name:'USRDS first transplant · 7,379', n:7379,
      period:'1996–2011 · U.S. adult first kidney transplant recipients', source:'usrdsTransplant', citation:'O’Shaughnessy et al., Table 1',
      note:'Adult first kidney transplant recipients with kidney failure attributed to IgAN. Age, education, payer and geographic region describe patients at transplantation.',
      age:[['Under 40',3457],['40–59',3223],['60–69',578],['70+',121]],
      sex:[['Male',5003],['Female',2376]],
      race:[['White',5580],['Black',392],['Asian',1219],['Other',188]],
      ethnicity:[['Hispanic ethnicity',810],['Unknown',123]],
      regions:[1398,1838,2177,1966],
      education:[['Completed college',3573],['Did not complete college',2599],['Unknown',1207]],
      insurance:[['Private',4476],['Medicare',2496],['Medicaid',243],['Veterans Affairs',44],['Other payer',98]],
      insuranceTitle:'Insurance at first transplant',
      charts:[{title:'Clinical profile at baseline',rows:[['Hypertension',5729],['Diabetes',273]],caption:'Comorbidities at first transplant.'}]
    },
    {
      id:'komodo-biopsy', name:'Komodo biopsy claims · 5,850', n:5850,
      period:'2020–2024 · U.S. claims and laboratory results', source:'komodoBiopsy', citation:'Paul et al., ISPOR 2026 abstract',
      note:'Adults with at least one IgAN diagnosis and a kidney biopsy procedure recorded in claims. The public abstract reports rounded percentages.',
      demographicsAsRates:true,
      ageStats:[['Mean age at index','47 years'],['Standard deviation','16 years']],
      sex:[['Male',57],['Female',43]],
      singlePayer:['Commercial',68],
      clinicalRates:[['Hypertension',73]]
    },
    {id:'usrds-kidney-failure', name:'USRDS treated kidney failure · 10,101', period:'2008–2018 · IgAN-attributed', n:10101, source:'usrds', citation:'Bensink et al., Table 1',
      ageStats:[['Median age at registration','47 years']],
      sex:[['Male',6650],['Female, by difference',3451]],
      race:[['White',7661],['Asian',1446],['Black',644],['Native Hawaiian / Pacific Islander',168],['Other',182]],
      clinicalRates:[['Hypertension',87.5],['Diabetes',12.9]],
      note:'Registry of patients with kidney failure treated by dialysis or transplant. Median age at registration was 47. Residence and age-band counts for these patients were unavailable in the main table.'},
    {
      id: 'medicare',
      name: 'Medicare · USRDS kidney failure · 1,696',
      period: '2008–2018 · U.S. treated kidney failure attributed to IgAN',
      n: 1696,
      source: 'usrdsProfile', citation: 'Bensink et al., Table 1',
      note: 'Patients had continuous Medicare Parts A and B for one year from the first dialysis or transplant, or until death if earlier. This is the same subgroup used in Costs and care use.',
      ageStats: [['Median age','65 years'],['Mean age','59.7 years'],['Standard deviation','17.1 years']],
      sex: [['Male',1130],['Female, by difference',566]],
      race: [['White',1372],['Asian',155],['Black',108],['Native Hawaiian / Other Pacific Islander',22],['Other',39]],
      egfr: 8.8,
      comorbidities: [['History of hypertension',1506],['Diabetes',395],['Congestive heart failure',276]]
    },
    {
      id: 'medicaid',
      name: 'Medicaid · coverage in published cohorts',
      coverageStudies: [
        {
          title: 'Optum Market Clarity',
          note: 'U.S. health records, January 2007–March 2021. Adults in the linked-claims subset were identified between July 2007 and September 2020. Insurance was recorded at baseline.',
          source: 'optumArticle',
          citation: 'Lerma et al., Table 1',
          rows: [['All identified IgAN patients',1372,9984],['Adults with linked claims',92,813]]
        },
        {
          title: 'CURE-CKD',
          note: 'Medicaid was recorded as primary insurance at Providence and UCLA Health.',
          source: 'cureCkd',
          citation: 'Tuttle et al., Table 1',
          rows: [['Patients at Providence and UCLA Health',236,2571]]
        },
        {
          title: 'Komodo + Norstella',
          note: 'Payer was recorded at cohort entry. This denominator includes only 1,285 patients with a recorded payer; another 535 had unknown payer.',
          source: 'komodoNorstella',
          citation: 'Shah et al., Table 1',
          rows: [['Adults with serial proteinuria measurements and known payer',86,1285]]
        },
        {
          title: 'USRDS kidney failure registry',
          note: 'U.S. registrations, 2008–2018. Medicaid was recorded at registration. The Medicare subgroup sits within the overall registry cohort, and coverage types could overlap.',
          source: 'usrdsProfile',
          citation: 'Bensink et al., Table 1',
          rows: [['All treated kidney failure attributed to IgAN',1682,10101],['Within the Medicare Parts A and B subgroup',406,1696]]
        }
      ]
    }
  ],
  regions: [
    ['Northeast','CT ME MA NH RI VT NJ NY PA'],
    ['Midwest','IN IL MI OH WI IA KS MN MO NE ND SD'],
    ['South','DE FL GA MD NC SC VA DC WV AL KY MS TN AR LA OK TX'],
    ['West','AZ CO ID MT NV NM UT WY AK CA HI OR WA']
  ],
  drugs: [['Tarpeyo','Budesonide'],['Filspari','Sparsentan'],['Fabhalta','Iptacopan'],['Vanrafia','Atrasentan'],['Voyxact','Sibeprenlimab'],['Trutakna','Atacicept']]
};
