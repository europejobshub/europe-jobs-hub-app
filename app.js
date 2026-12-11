
const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTetZ63eNd6hIcqJrrdIb7gtFcTcTakyMpuOMZpcrfSruRuekkWwIJZkybkKlpgvXNVULOaxjIrq1P8/pub?gid=703228367&single=true&output=csv";

const FALLBACK = [
  {
    title: "Construction Workers",
    category: "Construction",
    country: "Montenegro",
    salary: "€800–€1,200",
    type: "Regular Visa",
    details: "https://forms.gle/BXfohJswauLkeqQE7",
    apply: "https://forms.gle/wCB4CGKuAYCZpuFd7"
  },
  {
    title: "Restaurant & Kitchen Staff",
    category: "Hospitality",
    country: "Montenegro",
    salary: "€800–€1,300",
    type: "6-Month Seasonal Visa",
    details: "https://forms.gle/BR6gAxCjaToAbCL17",
    apply: "https://forms.gle/wCB4CGKuAYCZpuFd7"
  }
];

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];

    if (c === '"' && quoted && text[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (c === '"') {
      quoted = !quoted;
    } else if (c === ',' && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((c === '\n' || c === '\r') && !quoted) {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some(x => x.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += c;
    }
  }

  row.push(cell);
  if (row.some(x => x.trim())) rows.push(row);
  return rows;
}

function renderJobs(jobs) {
  const host = document.getElementById("jobList");
  host.innerHTML = "";

  jobs.forEach(job => {
    const cat = (job.category || "").toLowerCase();
    const isHospitality =
      cat.includes("hospital") ||
      cat.includes("restaurant") ||
      cat.includes("kitchen");

    const card = document.createElement("article");
    card.className = "job-card";

    const img = document.createElement("div");
    img.className = "job-image " +
      (isHospitality ? "hospitality" : "construction");

    const content = document.createElement("div");
    content.className = "job-content";

    const tag = document.createElement("span");
    tag.className = "tag" + (isHospitality ? " gold" : "");
    tag.textContent = job.category || "JOB";

    const title = document.createElement("h3");
    title.textContent = job.title || "Job Opportunity";

    const meta = document.createElement("p");
    meta.textContent = [
      job.country || "Montenegro",
      job.type
    ].filter(Boolean).join(" · ");

    const salary = document.createElement("strong");
    salary.textContent = job.salary || "Contact for details";

    const actions = document.createElement("div");
    actions.className = "actions";

    const details = document.createElement("a");
    details.className = "outline-btn";
    details.href = job.details || "#";
    details.target = "_blank";
    details.rel = "noopener";
    details.textContent = "Job Details";

    const apply = document.createElement("a");
    apply.className = "small-btn";
    apply.href = job.apply ||
      "https://forms.gle/wCB4CGKuAYCZpuFd7";
    apply.target = "_blank";
    apply.rel = "noopener";
    apply.textContent = "Apply Now";

    actions.append(details, apply);
    content.append(tag, title, meta, salary, actions);
    card.append(img, content);
    host.append(card);
  });

  document.getElementById("jobCount").textContent =
    jobs.length + " opportunities";
}

async function loadJobs() {
  try {
    const res = await fetch(CSV_URL, { cache: "no-store" });

    if (!res.ok) throw new Error("CSV request failed");

    const rows = parseCSV(await res.text());
    const headers = rows.shift().map(x => x.trim().toLowerCase());

    const get = (r, key) => {
      const i = headers.indexOf(key.toLowerCase());
      return i < 0 ? "" : (r[i] || "").trim();
    };

    const jobs = rows.map(r => ({
      title: get(r, "Job Title"),
      category: get(r, "Category"),
      country: get(r, "Country"),
      salary: get(r, "Salary"),
      type: get(r, "Job Type"),
      details: get(r, "Job Details Link"),
      apply: get(r, "Apply Now Link"),
      status: get(r, "Job Status")
    })).filter(j =>
      j.title && (!j.status || /active|open/i.test(j.status))
    );

    if (jobs.length) {
      renderJobs(jobs);
      document.getElementById("statusMessage").textContent =
        "Vacancies loaded from the EUROPE JOBS HUB job database.";
    } else {
      renderJobs(FALLBACK);
      document.getElementById("statusMessage").textContent =
        "Showing saved vacancies.";
    }

  } catch (e) {
    renderJobs(FALLBACK);
    document.getElementById("statusMessage").textContent =
      "Showing saved vacancies. Live job updates will appear when the public job sheet is reachable.";
  }
}

let lang = "en";

document.getElementById("languageToggle").addEventListener("click", () => {
  lang = lang === "en" ? "bn" : "en";
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });

  document.getElementById("languageToggle").textContent =
    lang === "en" ? "বাংলা" : "English";
});

document.getElementById("year").textContent =
  new Date().getFullYear();

loadJobs();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
