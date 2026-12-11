"""Build the dashboard's product-level extracts from public CMS files."""
import csv
import json
import sys
from collections import defaultdict
from decimal import Decimal

brands = {'81749000401': 'Tarpeyo', '68974020030': 'Filspari', '68974040030': 'Filspari',
          '00078118920': 'Fabhalta', '00078142015': 'Vanrafia', '59148040075': 'Voyxact'}
groups = defaultdict(lambda: [0, Decimal(0), 0])
with open(sys.argv[1], newline='', encoding='utf-8-sig') as source:
    for row in csv.DictReader(source):
        brand = brands.get(row['NDC'])
        if not brand or row['Year'] != '2025':
            continue
        key = brand, row['State'], row['Utilization Type']
        totals = groups[key]
        if row['Suppression Used'].lower() == 'true':
            totals[2] += 1
            continue
        totals[0] += int(row['Number of Prescriptions'])
        totals[1] += Decimal(row['Medicaid Amount Reimbursed'])

medicaid = [[*key, fills, float(amount), suppressed]
            for key, (fills, amount, suppressed) in sorted(groups.items())]
medicare = []
for path in sys.argv[2:]:
    with open(path, encoding='utf-8') as source:
        for row in json.load(source):
            if row['Mftr_Name'] != 'Overall':
                continue
            for year in (2022, 2023, 2024):
                spend = row[f'Tot_Spndng_{year}']
                if spend:
                    medicare.append([row['Brnd_Name'], year, float(spend),
                                     int(row[f'Tot_Clms_{year}']),
                                     int(row[f'Tot_Benes_{year}'] or 0) or None])

json.dump({'medicaid': medicaid, 'partD': medicare}, sys.stdout,
          ensure_ascii=False, separators=(',', ':'))
