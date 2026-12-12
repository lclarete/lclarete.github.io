(() => {
  const brands = ["Tarpeyo", "Filspari", "Fabhalta", "Vanrafia", "Voyxact", "Trutakna"];
  const files = {
    sales: "pharmaceutical-sales.csv",
    forms: "manufacturer-adoption.csv",
    starts: "treatment-starts-evidence.csv"
  };
  const requests = new Map();
  const namespace = "http://www.w3.org/2000/svg";
  const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 });
  const day = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
  const month = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", timeZone: "UTC" });

  function parseCsv(text) {
    const rows = [];
    let row = [], field = "", quoted = false;
    for (let i = 0; i <= text.length; i++) {
      const char = text[i];
      if (char === '"') {
        if (quoted && text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = !quoted;
        }
      } else if (!quoted && (char === "," || char === "\n" || char === undefined)) {
        row.push(field);
        field = "";
        if (char !== ",") {
          if (row.some(Boolean)) rows.push(row);
          row = [];
        }
      } else if (char !== undefined && (char !== "\r" || quoted)) {
        field += char;
      }
    }
    const headers = rows.shift();
    if (!headers) throw new Error("Empty manufacturer data file");
    return rows.map(values => Object.fromEntries(headers.map((key, i) => [key, values[i] ?? ""])));
  }

  function loadData(file) {
    if (!requests.has(file)) {
      requests.set(file, fetch("./data/master/" + file).then(response => {
        if (!response.ok) throw new Error("Manufacturer data unavailable");
        return response.text();
      }).then(parseCsv).catch(error => {
        requests.delete(file);
        throw error;
      }));
    }
    return requests.get(file);
  }

  function getDate(value) {
    return new Date(value + "T00:00:00Z");
  }

  function quarter(value) {
    const date = getDate(value);
    return "Q" + (Math.floor(date.getUTCMonth() / 3) + 1) + " " + date.getUTCFullYear();
  }

  function color(brand) {
    return "var(--forecast-" + brand.toLowerCase() + ")";
  }

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function svgElement(tag, attrs, content) {
    const node = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    if (content) node.textContent = content;
    return node;
  }

  function pointFromObservation(row, period, amount, group) {
    const scale = row.currency === "JPY" ? 1e9 : row.currency === "USD" ? 1e6 : 1;
    return {
      brand: row.brand,
      date: row.period_end,
      period,
      value: amount / scale,
      display: row.currency === "JPY" ? "¥" + number.format(amount / scale) + "B"
        : row.currency === "USD" ? "US$" + number.format(amount / scale) + "M"
        : number.format(amount),
      metric: row.metric,
      scope: [row.geo, row.scope].filter(Boolean).join(" · "),
      source: row.ref,
      earlierSource: row.earlierSource,
      note: row.notes,
      calculated: row.status === "calculated",
      group
    };
  }

  function salesPoints(rows) {
    const chosenGeography = {
      Tarpeyo: "US", Filspari: "US", Fabhalta: "US", Vanrafia: "Global",
      Voyxact: "Company total", Trutakna: "US"
    };
    const quarterly = rows.filter(row => row.geo === chosenGeography[row.brand]
      && row.frequency === "quarterly" && row.basis === "interval"
      && ["USD", "JPY"].includes(row.currency) && row.value !== "");
    for (const year of ["2025", "2026"]) {
      const first = quarterly.find(row => row.brand === "Tarpeyo" && row.period_end === year + "-06-30");
      const half = rows.find(row => row.brand === "Tarpeyo" && row.geo === "US" && row.currency === "USD"
        && row.period_start === year + "-04-01" && row.period_end === year + "-09-30");
      if (!first || !half || quarterly.some(row => row.brand === "Tarpeyo" && row.period_end === half.period_end)) continue;
      quarterly.push({
        ...half,
        value: Number(half.value) - Number(first.value),
        status: "calculated",
        earlierSource: first.ref,
        notes: "Quarter calculated from the April to September total less April to June. Asahi Kasei reports rounded US dollar amounts."
      });
    }
    return quarterly.filter(row => Number(row.value) >= 0).map(row => pointFromObservation(
      row, quarter(row.period_end), Number(row.value), row.currency));
  }

  function formPoints(rows) {
    const metrics = ["New enrollments", "Start forms", "Cumulative start forms"];
    return rows.filter(row => metrics.includes(row.metric) && row.value !== ""
      && (row.basis === "cumulative" || row.frequency === "quarterly")).map(row => {
      const cumulative = row.basis === "cumulative";
      const point = pointFromObservation(row, cumulative ? day.format(getDate(row.period_end)) : quarter(row.period_end),
        Number(row.value), cumulative ? "Cumulative" : "Quarterly");
      const qualifier = row.notes.startsWith("Approximate") ? "≈" : row.notes.startsWith("Strictly greater") ? ">" : "";
      point.display = qualifier + point.display + (row.metric === "New enrollments" ? " enrollments" : " PSFs");
      return point;
    });
  }

  function prescriptionSharePoints(rows) {
    return rows.filter(row => ["Fabhalta", "Vanrafia"].includes(row.brand)
      && row.metric === "US new-to-brand prescription share" && row.scope === "IgAN" && row.value !== "")
      .map(row => {
        const point = pointFromObservation(row, row.period, Number(row.value), "NBRx");
        point.display = "≈" + point.display + "%";
        return point;
      });
  }

  function drawPlot(mount, options) {
    const { width, height, points, start, end, yLabel, step, selectable, detail } = options;
    const left = 48, right = width - 18, top = 19, bottom = height - 32;
    const span = end - start;
    const highest = Math.max(step, ...points.map(point => point.value));
    const gridStep = Math.max(step, Math.ceil(highest * 1.06 / (4 * step)) * step);
    const limit = gridStep * 4;
    const x = date => left + (date - start) / span * (right - left);
    const y = value => bottom - value / limit * (bottom - top);
    const svg = svgElement("svg", { viewBox: "0 0 " + width + " " + height, role: "img", "aria-label": yLabel });
    svg.append(svgElement("text", { x: left, y: 12, class: "manufacturer-axis" }, yLabel));

    for (let i = 0; i <= 4; i++) {
      const gridY = y(i * gridStep);
      svg.append(svgElement("path", { d: "M" + left + " " + gridY + "H" + right, class: "manufacturer-grid" }),
        svgElement("text", { x: left - 7, y: gridY + 4, "text-anchor": "end", class: "manufacturer-axis" }, number.format(i * gridStep)));
    }
    if (options.dateTicks) {
      for (const date of options.dateTicks) {
        svg.append(svgElement("path", { d: "M" + x(date) + " " + top + "V" + bottom, class: "manufacturer-grid" }),
          svgElement("text", { x: x(date), y: bottom + 23, "text-anchor": "middle", class: "manufacturer-axis" }, month.format(date)));
      }
    } else {
      for (let year = start.getUTCFullYear(); year <= end.getUTCFullYear(); year++) {
        const january = new Date(Date.UTC(year, 0, 1));
        const july = new Date(Date.UTC(year, 6, 1));
        if (january >= start) svg.append(svgElement("path", { d: "M" + x(january) + " " + top + "V" + bottom, class: "manufacturer-grid" }));
        if (july >= start && july <= end) svg.append(svgElement("text",
          { x: x(july), y: bottom + 23, "text-anchor": "middle", class: "manufacturer-axis" }, String(year)));
      }
    }

    for (const brand of brands) {
      const series = points.filter(point => point.brand === brand).sort((a, b) => a.date.localeCompare(b.date));
      if (options.quarterly) {
        for (let i = 1; i < series.length; i++) {
          const previous = series[i - 1];
          const next = series[i];
          const days = (getDate(next.date) - getDate(previous.date)) / 86400000;
          if (days < 75 || days > 103) continue;
          svg.append(svgElement("path", {
            d: "M" + x(getDate(previous.date)) + " " + y(previous.value) + "L" + x(getDate(next.date)) + " " + y(next.value),
            stroke: color(brand), "stroke-width": 2, fill: "none", "data-brand": brand
          }));
        }
      }
      for (const point of series) {
        const px = x(getDate(point.date)), py = y(point.value);
        const caption = [brand, point.period, point.display, point.scope].join(" · ");
        const target = svgElement("g", { tabindex: "0", role: "button", "aria-label": caption,
          "data-manufacturer-brand": brand, "data-manufacturer-period": point.period, class: "manufacturer-point" });
        target.append(svgElement("title", {}, caption));
        target.append(svgElement("circle", { cx: px, cy: py, r: 10, fill: "transparent" }));
        target.append(svgElement("circle", { cx: px, cy: py, r: point.calculated ? 4.5 : 3.7,
          stroke: color(brand), "stroke-width": 2, fill: point.calculated ? "var(--bg)" : color(brand) }));
        target.addEventListener("click", () => selectable(point, detail));
        target.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectable(point, detail);
          }
        });
        svg.append(target);
      }
    }
    mount.append(svg);
    if (!points.length) mount.append(element("p", "No reported data for the selected products.", "manufacturer-note"));
  }

  function appendSource(parent, url, title) {
    if (!/^https?:\/\//i.test(url || "")) return;
    const link = element("a", title);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    parent.append(document.createTextNode(" "), link);
  }

  function showDetail(point, parent) {
    parent.replaceChildren(element("strong", point.brand + " · " + point.display + " · " + point.period));
    parent.append(element("p", [point.metric, point.scope, point.calculated ? "Calculated from company reports" : ""]
      .filter(Boolean).join(" · ")));
    if (point.note) parent.append(element("p", point.note));
    appendSource(parent, point.source, "Source");
    appendSource(parent, point.earlierSource, "Earlier report");
  }

  function showEvidence(panel, rows, picked) {
    const rank = { Tarpeyo: "PERFORM", Filspari: "Komodo oral therapy adherence study",
      Fabhalta: "APPRISE-IgAN", Vanrafia: "APPRISE-IgAN", Voyxact: "Spherix Patient Chart Dynamix" };
    const preferred = {
      Tarpeyo: "Patients treated and enrolled in registry", Filspari: "Patients in first-paid-claim analysis",
      Fabhalta: "Patients enrolled with recorded treatment initiation", Vanrafia: "Patients enrolled with recorded treatment initiation",
      Voyxact: "Charts reporting a sibeprenlimab prescription", Trutakna: "Paid claims acknowledged"
    };
    const list = element("div", "", "manufacturer-evidence");
    for (const brand of brands.filter(name => picked.has(name))) {
      const row = rows.find(item => item.brand === brand && item.metric === preferred[brand]
        && (!rank[brand] || item.cohort === rank[brand]));
      const line = element("div", "", "manufacturer-evidence-row");
      const label = element("strong", brand);
      label.style.color = color(brand);
      const value = element("strong", row?.value ? number.format(Number(row.value)) : "Count undisclosed");
      const summary = element("span", row ? row.metric + " · " + row.period : "No verified disclosure");
      if (row?.source_url) appendSource(summary, row.source_url, "Source");
      line.append(label, value, summary);
      list.append(line);
    }
    panel.append(list);
  }

  window.mountManufacturerForecast = (root, mode) => {
    const panel = root.querySelector("#fc-manufacturer");
    const dispensing = root.querySelector("#fc-dispensing");
    if (!panel || !dispensing) return;
    root.querySelectorAll(".manufacturer-view-link").forEach(link => {
      if (link.dataset.mode === mode) link.setAttribute("aria-current", "page");
    });
    if (mode === "dispensing") return;

    dispensing.hidden = true;
    panel.hidden = false;
    panel.querySelector(".manufacturer-note").textContent = {
      sales: "Quarterly product sales as reported. US, global and company totals are labeled separately. Hollow points and * identify figures calculated from company reports.",
      forms: "Quarterly enrollments and patient start forms appear above cumulative launch forms. Form counts measure enrollment activity.",
      starts: "Novartis estimates share of new-to-brand prescriptions for Fabhalta and Vanrafia. The counts below come from studies and audits. The reviewed disclosures did not provide national commercial new-start counts."
    }[mode];

    const selected = new Set(brands);
    const controls = panel.querySelector(".manufacturer-brands");
    const valueLabels = new Map();
    const plot = panel.querySelector(".manufacturer-plot");
    const detail = panel.querySelector(".manufacturer-detail");
    let redraw = () => {};
    for (const brand of brands) {
      const label = element("label", "", "manufacturer-drug");
      label.style.color = color(brand);
      const input = element("input");
      input.type = "checkbox";
      input.checked = true;
      input.addEventListener("change", () => {
        if (input.checked) selected.add(brand);
        else selected.delete(brand);
        detail.textContent = "";
        redraw();
      });
      const amount = element("span", "", "manufacturer-drug-value");
      valueLabels.set(brand, amount);
      label.append(input, element("span", brand), amount);
      controls.append(label);
    }

    plot.textContent = "Loading manufacturer reports…";
    Promise.all([loadData(files[mode]), mode === "starts" ? loadData(files.forms) : null]).then(([rows, adoption]) => {
      if (!panel.isConnected) return;
      const points = mode === "sales" ? salesPoints(rows) : mode === "forms" ? formPoints(rows) : prescriptionSharePoints(adoption);
      for (const brand of brands) {
        const newest = points.filter(point => point.brand === brand).sort((a, b) => b.date.localeCompare(a.date))[0];
        const label = valueLabels.get(brand);
        if (!newest) {
          if (mode !== "starts") label.textContent = "No public count";
          continue;
        }
        const region = mode === "sales" ? newest.scope.split(" · ")[0] : "";
        label.textContent = [newest.display + (newest.calculated ? "*" : ""), region].filter(Boolean).join(" · ");
        label.title = newest.period + " · " + newest.metric + " · " + newest.scope;
      }
      redraw = () => {
        plot.replaceChildren();
        const width = Math.max(320, plot.clientWidth);
        if (mode === "starts") {
          const visible = points.filter(point => selected.has(point.brand));
          if (visible.length) drawPlot(plot, {
            width, height: 165, points: visible, yLabel: "US IgAN new-to-brand prescription share (%)", step: 5,
            start: new Date(Date.UTC(2025, 6, 1)), end: new Date(Date.UTC(2026, 5, 30)),
            dateTicks: [...new Set(points.map(point => point.date))].map(getDate),
            selectable: showDetail, detail
          });
          showEvidence(plot, rows, selected);
          return;
        }
        const definitions = mode === "sales"
          ? [
            { group: "USD", yLabel: "US$ millions · US sales and labeled global sales", step: 10, quarterly: true },
            { group: "JPY", yLabel: "JPY billions · company total", step: 2, quarterly: true }
          ] : [
            { group: "Quarterly", yLabel: "Quarterly enrollments / PSFs", step: 100, quarterly: true },
            { group: "Cumulative", yLabel: "Cumulative patient start forms", step: 50, quarterly: false }
          ];
        for (const definition of definitions) {
          const group = points.filter(point => point.group === definition.group);
          if (!group.length) continue;
          const recentPeriod = definition.group === "JPY" || definition.group === "Cumulative";
          const timelineStart = recentPeriod
            ? new Date(Date.UTC(2026, 0, 1)) : new Date(Date.UTC(2022, 0, 1));
          drawPlot(plot, {
            width, ...definition,
            height: definition.group === "USD" || definition.group === "Quarterly" ? 215 : 137,
            start: timelineStart,
            end: new Date(Date.UTC(2026, 11, 31)),
            points: group.filter(point => selected.has(point.brand)),
            selectable: showDetail,
            detail
          });
        }
      };
      redraw();
      const observer = new ResizeObserver(() => {
        if (panel.isConnected) redraw();
        else observer.disconnect();
      });
      observer.observe(controls);
      const show = points.filter(point => selected.has(point.brand)).sort((a, b) => b.date.localeCompare(a.date))[0];
      if (show) showDetail(show, detail);
    }).catch(() => {
      if (panel.isConnected) plot.textContent = "The manufacturer data file could not be loaded. Refresh to retry.";
    });
  };
})();
