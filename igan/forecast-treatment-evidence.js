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

  const treatedCohortMetrics = new Set([
    "Patients treated and enrolled in registry",
    "Patients treated for at least nine consecutive months",
    "Patients treated in case series",
    "Treated patients enrolled"
  ]);

  function observedPoint(row) {
    const active = treatedCohortMetrics.has(row.metric);
    const count = row.unit === "people" && row.value !== "" ? Number(row.value) : null;
    const measure = row.metric.includes("paid-claim analysis") ? "claim cohort"
      : row.metric.includes("Charts") ? "Rx records"
      : active ? "treated cohort" : "start cohort";
    const display = count !== null ? formatter.format(count) + " " + measure
      : row.unit === "days" ? row.indication + " ≤" + row.value + " days to first starts" : "Paid claims confirmed";
    return {
      ...row, count, display,
      year: Number(row.period_end.slice(0, 4)) || Number(row.period.match(/20\d\d/g)?.at(-1)),
      control: (active ? "active-" : "starts-") + brands.indexOf(row.brand)
    };
  }

  function load() {
    if (loading) return;
    loading = true;
    Promise.all([read("treatment-starts-evidence.csv?v=20261211-2"), read("manufacturer-adoption.csv")])
      .then(([studies, adoption]) => {
        evidence = studies.map(observedPoint);
        share = adoption.filter(row => brands.includes(row.brand) && row.scope === "IgAN"
          && row.metric === "US new-to-brand prescription share" && row.value !== "").map(row => ({
          ...row, count: null, year: Number(row.period_end.slice(0, 4)),
          display: "≈" + row.value + "% NBRx share",
          indication: row.scope, source_url: row.ref, reporting_entity: "Novartis estimate",
          control: "starts-" + brands.indexOf(row.brand)
        }));
        window.fcDraw?.();
      }).catch(() => { loading = false; });
  }

  function node(tag, attrs, content) {
    const element = document.createElementNS(svgNamespace, tag);
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
    if (content) element.textContent = content;
    return element;
  }

  function addSources(article) {
    const list = article.querySelector("#forecast-evidence-source-list");
    if (!list || list.childElementCount || !evidence.length) return;
    const sources = new Map();
    for (const point of [...evidence, ...share]) {
      if (!/^https?:\/\//i.test(point.source_url)) continue;
      const captions = sources.get(point.source_url) ?? new Set();
      captions.add([point.brand, point.cohort || point.reporting_entity, point.period].filter(Boolean).join(" · "));
      sources.set(point.source_url, captions);
    }
    for (const [url, captions] of sources) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = url;
      link.textContent = [...captions].join(" / ");
      item.append(link);
      list.append(item);
    }
  }

  function drawPoint(svg, point, scale) {
    const { X, Y, T, B, w, occupied } = scale;
    const x = X(point.year);
    const y = point.count === null ? T + 10 : Y(point.count);
    const color = "var(--forecast-" + point.brand.toLowerCase() + ")";
    const detail = [point.brand, point.display, point.metric, point.period, point.indication,
      point.cohort || point.reporting_entity, point.notes].filter(Boolean).join(" · ");
    const marker = node("g", { tabindex: 0, role: "button", "aria-label": detail, "data-detail": detail,
      "data-evidence-point": point.brand, "data-evidence-control": point.control, style: "cursor:pointer" });
    marker.append(node("title", {}, detail), node("circle", { cx: x, cy: y, r: 7, fill: "transparent" }));
    if (point.count === null) {
      marker.append(node("path", { d: "M" + x + " " + (y - 3) + " l3 3 -3 3 -3 -3 z",
        stroke: color, fill: "var(--surface,#fff)" }));
    } else {
      marker.append(node("circle", { cx: x, cy: y, r: 3, stroke: color, fill: "var(--surface,#fff)" }));
    }
    const labelWidth = point.display.length * 5.9 + 8;
    const offsets = [-9, 13, -22, 26, -35, 39, -48, 52, -61, 65];
    const centers = [x, x + labelWidth / 2 + 9, x - labelWidth / 2 - 9].map(
      center => Math.max(labelWidth / 2 + 7, Math.min(w - labelWidth / 2 - 7, center)));
    let placement;
    for (const dy of offsets) {
      const ly = y + dy;
      if (ly < T + 9 || ly > B - 5) continue;
      const lx = centers.find(center => !occupied.some(item =>
        Math.abs(item.x - center) < (item.w + labelWidth) / 2 && Math.abs(item.y - ly) < 12));
      if (lx !== undefined) {
        placement = { x: lx, y: ly, w: labelWidth };
        break;
      }
    }
    if (placement) {
      occupied.push(placement);
      if (Math.abs(placement.x - x) > 12 || Math.abs(placement.y - y) > 16) {
        marker.append(node("path", { d: "M" + x + " " + y + "L" + placement.x + " " + (placement.y - 4),
          stroke: color, opacity: 0.5 }));
      }
      marker.append(node("text", { x: placement.x, y: placement.y, "text-anchor": "middle",
        "font-size": 10, fill: color }, point.display));
    }
    svg.append(marker);
  }

  window.forecastTreatmentEvidence = {
    checkedPoints(article) {
      load();
      addSources(article);
      const selected = new Set(Array.from(article.querySelectorAll('[data-fc-toggle]:checked'), input => input.dataset.fcToggle));
      return [...evidence, ...share].filter(point => selected.has(point.control) && Number.isFinite(point.year));
    },
    draw(svg, scale, points) {
      for (const point of points) drawPoint(svg, point, scale);
    }
  };
})();
