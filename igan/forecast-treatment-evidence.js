(() => {
  const brands = ["Tarpeyo", "Filspari", "Fabhalta", "Vanrafia", "Voyxact", "Trutakna"];
  const svgNamespace = "http://www.w3.org/2000/svg";
  const formatter = new Intl.NumberFormat("en-US");
  let evidence = [];
  let share = [];
  let loading = false;

  function parseCsv(text) {
    const lines = [];
    let row = [], value = "", quoted = false;
    for (let i = 0; i <= text.length; i++) {
      const char = text[i];
      if (char === '"') {
        if (quoted && text[i + 1] === '"') {
          value += '"';
          i++;
        } else {
          quoted = !quoted;
        }
      } else if (!quoted && (char === "," || char === "\n" || char === undefined)) {
        row.push(value);
        value = "";
        if (char !== ",") {
          if (row.some(Boolean)) lines.push(row);
          row = [];
        }
      } else if (char !== undefined && (char !== "\r" || quoted)) {
        value += char;
      }
    }
    const columns = lines.shift();
    if (!columns) throw new Error("Missing forecast CSV header");
    return lines.map(values => Object.fromEntries(columns.map((column, i) => [column, values[i] ?? ""])));
  }

  async function read(file) {
    const response = await fetch("./data/master/" + file);
    if (!response.ok) throw new Error("Unable to load " + file);
    return parseCsv(await response.text());
  }

  function load() {
    if (loading) return;
    loading = true;
    Promise.all([read("treatment-starts-evidence.csv?v=20261211-2"), read("manufacturer-adoption.csv")])
      .then(([studies, adoption]) => {
        evidence = studies.map(row => ({
          ...row,
          year: Number(row.period_end.slice(0, 4)) || Number(row.period.match(/20\d\d/g)?.at(-1)),
          display: row.unit === "days" ? "≤" + row.value + " d" : row.value ? formatter.format(Number(row.value)) : "Paid",
          valueLabel: row.unit === "days" ? "Within " + row.value + " days"
            : row.value ? formatter.format(Number(row.value)) + " " + row.unit : "Count undisclosed"
        }));
        share = adoption.filter(row => brands.includes(row.brand) && row.scope === "IgAN"
          && row.metric === "US new-to-brand prescription share" && row.value !== "").map(row => ({
          ...row,
          year: Number(row.period_end.slice(0, 4)),
          display: "≈" + row.value + "%",
          valueLabel: "About " + row.value + "%",
          indication: row.scope,
          source_url: row.ref,
          reporting_entity: "Novartis"
        }));
        window.fcDraw?.();
      }).catch(() => {
        const message = document.getElementById("forecast-evidence-status");
        if (message) message.textContent = "The interactive treatment evidence could not load. The source data are listed below.";
      });
  }

  function node(tag, attrs, content) {
    const element = document.createElementNS(svgNamespace, tag);
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
    if (content) element.textContent = content;
    return element;
  }

  function label(x, y, value, attrs = {}) {
    return node("text", { x, y, fill: "currentColor", "font-size": 11, ...attrs }, value);
  }

  function line(x1, y1, x2, y2, opacity) {
    return node("path", { d: "M" + x1 + "," + y1 + "L" + x2 + "," + y2, stroke: "currentColor", opacity });
  }

  function pointRows(records, yearX, width) {
    const spacing = yearX(2026) - yearX(2025);
    const groups = new Map();
    for (const point of records) {
      if (!Number.isFinite(point.year)) continue;
      if (!groups.has(point.year)) groups.set(point.year, []);
      groups.get(point.year).push(point);
    }
    const marks = [];
    let count = 1;
    for (const [year, points] of groups) {
      const center = yearX(year);
      const left = Math.max(78, center - spacing / 2 + 2);
      const right = Math.min(width - 3, center + spacing / 2 - 2);
      const available = Math.max(30, right - left);
      let rows = [[]], length = 0;
      for (const point of points.sort((a, b) => (a.period_end || a.period).localeCompare(b.period_end || b.period))) {
        const size = 8 + point.display.length * 6.4;
        if (rows.at(-1).length && length + size + 5 > available) {
          rows.push([]);
          length = 0;
        }
        rows.at(-1).push({ point, size });
        length += size + 5;
      }
      count = Math.max(count, rows.length);
      rows.forEach((row, lineIndex) => {
        const rowWidth = row.reduce((total, entry) => total + entry.size + 5, -5);
        let x = Math.min(width - rowWidth - 2, Math.max(left, center - rowWidth / 2));
        row.forEach(({ point, size }) => {
          marks.push({ point, x, offset: lineIndex * 15 });
          x += size + 5;
        });
      });
    }
    return { marks, height: 19 + (count - 1) * 15 };
  }

  function drawMark(parent, point, x, y) {
    const color = "var(--forecast-" + point.brand.toLowerCase() + ")";
    const detail = [point.brand, point.valueLabel, point.metric, point.period,
      point.indication, point.notes].filter(Boolean).join(" · ");
    const mark = node("g", { tabindex: 0, role: "button", "aria-label": detail, "data-detail": detail,
      "data-evidence-point": point.brand, "data-evidence-year": point.year });
    mark.append(node("title", {}, detail),
      node("circle", { cx: x + 2, cy: y - 4, r: 2.5, stroke: color, fill: point.value ? color : "none" }),
      label(x + 8, y, point.display, { fill: color, "font-weight": 650 }));
    parent.append(mark);
  }

  function fillTables(article) {
    const table = article.querySelector("#forecast-evidence-table");
    if (!table || table.dataset.loaded) return;
    table.dataset.loaded = "true";
    const body = table.tBodies[0];
    body.replaceChildren();
    const sources = new Map();
    for (const point of [...evidence, ...share].sort((a, b) =>
      brands.indexOf(a.brand) - brands.indexOf(b.brand) || a.year - b.year)) {
      const row = body.insertRow();
      for (const value of [point.brand, point.valueLabel, point.metric, point.period,
        [point.cohort || point.reporting_entity, point.indication, point.notes].filter(Boolean).join(" · ")]) {
        row.insertCell().textContent = value;
      }
      if (/^https?:\/\//i.test(point.source_url)) {
        const entry = sources.get(point.source_url) ?? new Set();
        entry.add([point.brand, point.cohort || point.reporting_entity, point.period].filter(Boolean).join(" · "));
        sources.set(point.source_url, entry);
      }
    }
    const list = article.querySelector("#forecast-evidence-source-list");
    for (const [url, descriptions] of sources) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = url;
      link.textContent = [...descriptions].join(" / ");
      item.append(link);
      list.append(item);
    }
    for (const [name, records] of [["observed", evidence], ["share", share]]) {
      for (const cell of article.querySelectorAll("[data-forecast-evidence-" + name + "]")) {
        const points = records.filter(point => point.brand === cell.getAttribute("data-forecast-evidence-" + name));
        cell.textContent = points.map(point => point.display).join(" · ") || "—";
      }
    }
  }

  window.forecastTreatmentEvidence = {
    prepare(article, yearX, width) {
      load();
      if (!evidence.length) return null;
      fillTables(article);
      const sections = [
        { title: "Treatment-start evidence", subtitle: "Studies and launch reports by end or reporting year",
          names: brands, records: evidence },
        { title: "US IgAN new-to-brand prescription share", subtitle: "Novartis estimates, %",
          names: brands.filter(brand => share.some(point => point.brand === brand)), records: share }
      ].filter(section => section.names.length);
      let height = 6;
      for (const section of sections) {
        section.top = height;
        height += 47;
        section.rows = section.names.map(brand => {
          const row = pointRows(section.records.filter(point => point.brand === brand), yearX, width);
          const top = height;
          height += row.height;
          return { brand, row, top };
        });
        height += 7;
      }
      return {
        height,
        draw(svg, startY) {
          const panel = node("g", { transform: "translate(0," + startY + ")", "data-forecast-evidence-panel": "" });
          for (const section of sections) {
            const y = section.top;
            panel.append(line(0, y, width, y, 0.2),
              label(4, y + 14, section.title, { "font-weight": 700 }),
              label(4, y + 28, section.subtitle, { opacity: 0.75, "font-size": 10 }));
            const years = new Set(section.records.map(point => point.year).filter(Number.isFinite));
            for (const year of years) {
              const x = yearX(year);
              const last = section.rows.at(-1);
              panel.append(line(x, y + 47, x, last.top + last.row.height, 0.12),
                label(x, y + 42, String(year), { "text-anchor": "middle", opacity: 0.85 }));
            }
            for (const { brand, row, top } of section.rows) {
              panel.append(label(4, top + 13, brand, { fill: "var(--forecast-" + brand.toLowerCase() + ")",
                "font-weight": 650 }));
              for (const { point, x, offset } of row.marks) drawMark(panel, point, x, top + 13 + offset);
            }
          }
          svg.append(panel);
        }
      };
    }
  };
})();
