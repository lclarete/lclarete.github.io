(() => {
  const counts = {"Filspari":{"2023 Q1":{"MCOU":[null,true]},"2023 Q2":{"FFSU":[null,true],"MCOU":[null,true]},"2023 Q3":{"FFSU":[55,false],"MCOU":[58,false]},"2023 Q4":{"FFSU":[97,false],"MCOU":[110,false]},"2024 Q1":{"FFSU":[148,false],"MCOU":[123,false]},"2024 Q2":{"FFSU":[161,false],"MCOU":[168,false]},"2024 Q3":{"FFSU":[222,false],"MCOU":[183,false]},"2024 Q4":{"FFSU":[239,false],"MCOU":[226,false]},"2025 Q1":{"FFSU":[332,false],"MCOU":[260,false]},"2025 Q2":{"FFSU":[333,false],"MCOU":[322,false]},"2025 Q3":{"FFSU":[421,false],"MCOU":[373,false]},"2025 Q4":{"FFSU":[430,false],"MCOU":[409,false]},"2026 Q1":{"FFSU":[477,false],"MCOU":[487,false]},"2026 Q2":{"FFSU":[493,false],"MCOU":[546,false]}},"Tarpeyo":{"2022 Q1":{"MCOU":[null,true]},"2022 Q2":{"FFSU":[18,false],"MCOU":[32,false]},"2022 Q3":{"FFSU":[52,false],"MCOU":[66,false]},"2022 Q4":{"FFSU":[65,false],"MCOU":[115,false]},"2023 Q1":{"FFSU":[75,false],"MCOU":[140,false]},"2023 Q2":{"FFSU":[165,false],"MCOU":[140,false]},"2023 Q3":{"FFSU":[187,false],"MCOU":[114,false]},"2023 Q4":{"FFSU":[192,false],"MCOU":[93,false]},"2024 Q1":{"FFSU":[198,false],"MCOU":[96,false]},"2024 Q2":{"FFSU":[257,false],"MCOU":[139,false]},"2024 Q3":{"FFSU":[312,false],"MCOU":[176,false]},"2024 Q4":{"FFSU":[289,false],"MCOU":[241,false]},"2025 Q1":{"FFSU":[351,false],"MCOU":[264,false]},"2025 Q2":{"FFSU":[332,false],"MCOU":[361,false]},"2025 Q3":{"FFSU":[391,false],"MCOU":[404,false]},"2025 Q4":{"FFSU":[331,false],"MCOU":[416,false]},"2026 Q1":{"FFSU":[321,false],"MCOU":[391,false]},"2026 Q2":{"FFSU":[330,false],"MCOU":[320,false]}},"Vanrafia":{"2025 Q2":{"MCOU":[null,true]},"2025 Q3":{"FFSU":[12,false],"MCOU":[21,false]},"2025 Q4":{"FFSU":[46,false],"MCOU":[48,false]},"2026 Q1":{"FFSU":[72,false],"MCOU":[74,false]},"2026 Q2":{"FFSU":[101,false],"MCOU":[75,false]}},"Fabhalta":{"2024 Q1":{"FFSU":[null,true],"MCOU":[21,false]},"2024 Q2":{"FFSU":[12,false],"MCOU":[40,false]},"2024 Q3":{"FFSU":[27,false],"MCOU":[50,false]},"2024 Q4":{"FFSU":[29,false],"MCOU":[52,false]},"2025 Q1":{"FFSU":[45,false],"MCOU":[50,false]},"2025 Q2":{"FFSU":[93,false],"MCOU":[85,false]},"2025 Q3":{"FFSU":[150,false],"MCOU":[99,false]},"2025 Q4":{"FFSU":[158,false],"MCOU":[109,false]},"2026 Q1":{"FFSU":[176,false],"MCOU":[119,false]},"2026 Q2":{"FFSU":[164,false],"MCOU":[117,false]}},"Voyxact":{"2025 Q4":{"MCOU":[null,true]},"2026 Q1":{"FFSU":[14,false],"MCOU":[70,false]},"2026 Q2":{"FFSU":[100,false],"MCOU":[141,false]}},"Trutakna":{}};
  const periods = Array.from({length: 18}, (_, i) => (2022 + Math.floor(i / 4)) + ' Q' + (1 + i % 4));
  const number = new Intl.NumberFormat('en-US');
  const channels = [['FFSU', 'Fee-for-Service'], ['MCOU', 'Managed Care']];
  const source = 'https://data.medicaid.gov/api/1/metastore/schemas/data-dictionary/items/6eb01b59-271e-4a58-b9b8-2d17e2cbd34b';
  const point = (drug, channel, period) => counts[drug][period]?.[channel];
  const formatted = record => {
    if (!record) return '—';
    const [value, partial] = record;
    return value == null ? 'Suppressed' : (partial ? '≥' : '') + number.format(value);
  };

  window.mountMedicaidChannels = section => {
    if (!section) return;
    section.innerHTML = `
      <div class="md-channel-header">
        <div><h2 id="md-channel-title">Medicaid fills by payment channel</h2>
          <p>U.S. quarterly prescriptions reimbursed · 2022–Q2 2026</p></div>
        <label>Medications <select aria-label="Medicaid chart medications"></select></label>
      </div>
      <div class="md-channel-legend" aria-hidden="true"></div>
      <div class="md-channel-charts"></div>
      <div class="md-channel-table-wrap"><table aria-label="Recent quarterly Medicaid prescriptions by payment channel"></table></div>
      <p class="md-channel-note">The two charts use the same scale. “—” means no published count. “≥” marks a published subtotal. Counts include refills and all indications. <a href="${source}" target="_blank" rel="noopener">CMS field definitions</a></p>`;
    const selector = section.querySelector('select');
    const legend = section.querySelector('.md-channel-legend');
    const figures = section.querySelector('.md-channel-charts');
    const table = section.querySelector('table');
    for (const item of ['Filspari + Tarpeyo', ...Object.keys(counts)]) {
      selector.add(new Option(item, item));
    }

    function chart(drugs, channel, title, top) {
      const width = 460, height = 172, left = 42, right = 16, bottom = 27, plotHeight = 128;
      const x = i => left + (width - left - right) * i / (periods.length - 1);
      const y = value => height - bottom - value / top * plotHeight;
      let marks = '';
      for (let tick = 0; tick <= 4; tick++) {
        const value = top * tick / 4;
        marks += `<path class="md-channel-grid" d="M${left} ${y(value)}H${width-right}"/><text x="${left-6}" y="${y(value)+4}" text-anchor="end">${number.format(value)}</text>`;
      }
      for (const i of [0, 4, 8, 12, 17]) {
        const label = i === 17 ? '2026 Q2' : periods[i].slice(0,4);
        marks += `<text x="${x(i)}" y="${height-7}" text-anchor="${i === 17 ? 'end' : 'middle'}">${label}</text>`;
      }
      drugs.forEach((drug, index) => {
        let segment = '', markers = '';
        periods.forEach((period, i) => {
          const record = point(drug, channel, period);
          if (record?.[0] == null) {
            segment += ' ';
            return;
          }
          const position = x(i) + ' ' + y(record[0]);
          segment += (segment.endsWith(' ') || !segment ? 'M' : 'L') + position;
          markers += `<circle cx="${x(i)}" cy="${y(record[0])}" r="${record[1] ? 4 : 3}"${record[1] ? ' class="partial"' : ''}><title>${drug} · ${period} · ${formatted(record)}</title></circle>`;
        });
        marks += `<g class="md-channel-series series-${index}"><path d="${segment}"/>${markers}</g>`;
      });
      const hasValues = drugs.some(drug => periods.some(period => point(drug, channel, period)?.[0] != null));
      return `<figure><h3>${title}</h3>${hasValues
        ? `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${title} quarterly Medicaid fills for ${drugs.join(' and ')}">${marks}</svg>`
        : '<p class="md-channel-empty">No published quarterly counts in this period</p>'}</figure>`;
    }
    function draw() {
      const drugs = selector.value === 'Filspari + Tarpeyo' ? ['Filspari', 'Tarpeyo'] : [selector.value];
      const max = Math.max(0, ...drugs.flatMap(drug => periods.flatMap(period => channels.map(([code]) => point(drug, code, period)?.[0] ?? 0))));
      const top = Math.max(100, Math.ceil(max / 100) * 100);
      legend.innerHTML = drugs.map((drug, i) => `<span class="series-${i}">${drug}</span>`).join('');
      figures.innerHTML = channels.map(([code, label]) => chart(drugs, code, label, top)).join('');
      const headers = drugs.map(drug => `<th scope="colgroup" colspan="2">${drug}</th>`).join('');
      const subheaders = drugs.map(() => '<th scope="col">Fee-for-Service</th><th scope="col">Managed Care</th>').join('');
      const body = periods.slice(-4).map(period => {
        const cells = drugs.flatMap(drug => channels.map(([code]) => `<td>${formatted(point(drug, code, period))}</td>`)).join('');
        return `<tr><th scope="row">${period}</th>${cells}</tr>`;
      }).join('');
      table.innerHTML = `<thead><tr><th scope="col" rowspan="2">Quarter</th>${headers}</tr><tr>${subheaders}</tr></thead><tbody>${body}</tbody>`;
    }
    selector.addEventListener('change', draw);
    draw();
  };
})();
