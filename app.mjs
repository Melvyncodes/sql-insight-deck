const el = id => document.getElementById(id);
const chapters = [
  { key: "count", title: "Which form produced the most seconds?", note: "Use counts to plan how many pieces the studio must sort." },
  { key: "rate", title: "Which form had the highest share of seconds?", note: "Each percentage divides all seconds for a form by all pieces fired in that form. Bar length uses a fixed 0–100% scale." },
  { key: "issue", title: "Which flaw appears most often?", note: "These labels describe what inspectors saw. Finding the cause would take another investigation." }
];
let chapter = 0;
let report;

function render() {
  const month = el("month").value;
  const {key, title, note} = chapters[chapter];
  const rows = report.periods[month][key];
  const top = rows[0];
  const unit = key === "rate" ? "%" : "";
  const leaders = rows.filter(row => row.value === top.value).map(row => row.label).join(" and ");
  const detail = key === "rate" ? " of pieces fired" : " pieces";
  el("folio").textContent = month + "  /  Finding " + (chapter + 1) + " of 3";
  el("title").textContent = title;
  el("finding").textContent = leaders + " · " + top.value + unit + detail;
  el("reading").textContent = note;
  const scale = key === "rate" ? 100 : top.value || 1;
  el("plot").replaceChildren(...rows.map(row => {
    const item = document.createElement("li");
    const measure = document.createElement("div");
    measure.className = "measure";
    const label = document.createElement("strong");
    label.textContent = row.label;
    const number = document.createElement("span");
    number.textContent = key === "rate" ? row.seconds + " / " + row.fired + " · " + row.value + "%" : row.value;
    measure.append(label, number);
    const track = document.createElement("div");
    track.className = "track";
    track.setAttribute("aria-hidden", "true");
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.width = (100 * row.value / scale) + "%";
    track.append(bar);
    item.append(measure, track);
    return item;
  }));
  el("binding").textContent = "SQLite used " + month + " for the :month parameter.";
  el("query").textContent = report.queries[key];
  el("prev").disabled = chapter === 0;
  el("next").disabled = chapter === chapters.length - 1;
}

try {
  const response = await fetch("./report.json");
  if (!response.ok) throw Error("Report unavailable");
  report = await response.json();
  for (const month of Object.keys(report.periods)) el("month").add(new Option(month, month));
  el("month").disabled = false;
  el("month").addEventListener("change", render);
  el("prev").addEventListener("click", () => { chapter--; render(); });
  el("next").addEventListener("click", () => { chapter++; render(); });
  render();
} catch {
  el("title").textContent = "The report could not load.";
  el("finding").textContent = "Serve this folder over HTTP and check that report.json is present.";
}
