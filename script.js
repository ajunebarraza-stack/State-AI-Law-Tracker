/* =============================================
   STATE AI LAW TRACKER — SCRIPT
   Self-updating via Anthropic API + web search
   ============================================= */

// ─── SEED DATA ──────────────────────────────────────────────────────────────
// Researched from IAPP, Baker Botts, NCSL, Orrick, and other legal sources.
// The tracker will attempt to extend this list on each page load.

const SEED_LAWS = [
  {
    id: "ca-ab-2013",
    name: "California AI Training Data Transparency Act (AB 2013)",
    state: "California",
    issue: "Transparency & Disclosure",
    effectiveDate: "2026-01-01",
    status: "Enacted",
    description: "Requires developers of generative AI systems that are publicly available in California to disclose detailed information about training data, including sources, owners, and data categories. Developers must audit training datasets for all systems developed or substantially modified on or after January 1, 2022. Enforcement is expected under California's Unfair Competition laws."
  },
  {
    id: "ca-sb-942",
    name: "California AI Transparency Act (SB 942)",
    state: "California",
    issue: "Transparency & Disclosure",
    effectiveDate: "2026-08-02",
    status: "Enacted",
    description: "Mandates that AI systems publicly accessible in California with more than one million monthly visitors must implement watermarks, latent disclosures, and AI detection tools for content generated or materially altered by AI. Penalties are $5,000 per violation per day. Exemptions apply for non-user-generated video games, TV shows, streaming content, and movies."
  },
  {
    id: "ca-sb-53",
    name: "California Transparency in Frontier AI Act (SB 53)",
    state: "California",
    issue: "High-Risk AI Systems",
    effectiveDate: "2026-01-01",
    status: "Enacted",
    description: "Requires 'frontier developers' of large AI models trained using more than 10^26 FLOPS to publish risk frameworks, report critical safety incidents, and implement whistleblower protections. Large frontier developers with over $500M annual revenue face enhanced obligations. Penalties can reach $1 million per violation."
  },
  {
    id: "co-sb-205",
    name: "Colorado Artificial Intelligence Act (SB 24-205)",
    state: "Colorado",
    issue: "High-Risk AI Systems",
    effectiveDate: "2026-06-30",
    status: "Enacted",
    description: "The first comprehensive U.S. state AI law, modeled on the EU AI Act. Requires developers and deployers of high-risk AI systems used in employment, housing, credit, healthcare, education, insurance, or government services to conduct annual impact assessments, exercise reasonable care to prevent algorithmic discrimination, and provide consumer notice and opt-out rights. Safe harbor available for NIST AI RMF or ISO 42001 compliance. Penalties up to $20,000 per violation; enforced by Colorado Attorney General with no private right of action."
  },
  {
    id: "co-sb-169",
    name: "Colorado Insurance AI Anti-Discrimination Law (SB 21-169)",
    state: "Colorado",
    issue: "Automated Decision-Making",
    effectiveDate: "2021-09-01",
    status: "Enacted",
    description: "Prohibits insurers from using external consumer data and AI algorithms in ways that unfairly discriminate based on protected characteristics in underwriting, pricing, and other insurance decisions. Requires insurers to assess and mitigate algorithmic discrimination risks."
  },
  {
    id: "il-bipa",
    name: "Illinois Biometric Information Privacy Act (BIPA)",
    state: "Illinois",
    issue: "Biometric Data",
    effectiveDate: "2008-10-03",
    status: "Enacted",
    description: "Requires informed written consent before collecting biometric identifiers or information (including facial geometry and voice prints). Prohibits selling or profiting from biometric data. Has been extensively applied to AI systems using facial recognition and voice analysis, resulting in class-action settlements in the hundreds of millions. A 2024 amendment limits damages to once per type of violation rather than per occurrence."
  },
  {
    id: "il-ai-video-interview",
    name: "Illinois AI Video Interview Act",
    state: "Illinois",
    issue: "Employment & HR",
    effectiveDate: "2020-01-01",
    status: "Enacted",
    description: "Requires employers using AI to analyze video interviews of job candidates to: notify applicants that AI will be used, explain how the AI works and what characteristics it evaluates, obtain applicant consent before the interview, limit who may view the video, and delete videos upon applicant request."
  },
  {
    id: "il-hb-3773",
    name: "Illinois Human Rights Act Amendment (HB 3773)",
    state: "Illinois",
    issue: "Employment & HR",
    effectiveDate: "2026-01-01",
    status: "Enacted",
    description: "Makes it a civil rights violation to use AI for employment decisions—including recruitment, hiring, promotion, discharge, discipline, and tenure—without notifying employees, in a manner that discriminates against protected classes, or by using ZIP codes as proxies for protected characteristics. A private right of action is available."
  },
  {
    id: "nyc-ll-144",
    name: "New York City Local Law 144",
    state: "New York",
    issue: "Employment & HR",
    effectiveDate: "2023-07-05",
    status: "Enacted",
    description: "Regulates the use of automated employment decision tools (AEDTs) in hiring and promotion decisions within New York City. Requires employers and employment agencies to conduct independent annual bias audits of AEDTs, provide candidates prior notice of AEDT usage, and allow candidates to request alternative evaluation methods. Penalties range from $500 for a first violation to $1,500 per subsequent violation."
  },
  {
    id: "ny-s3008",
    name: "New York Algorithmic Pricing Disclosure (S 3008)",
    state: "New York",
    issue: "Consumer Privacy",
    effectiveDate: "2025-01-01",
    status: "Enacted",
    description: "Establishes disclosure requirements for 'personalized algorithmic pricing,' making New York one of the first states to regulate AI-driven dynamic pricing tools. Requires businesses to inform consumers when AI is used to set personalized prices based on their individual data or profiles."
  },
  {
    id: "ny-raise-act",
    name: "New York RAISE Act (AB 6453 / SB 6953)",
    state: "New York",
    issue: "High-Risk AI Systems",
    effectiveDate: "2026-01-01",
    status: "Pending",
    description: "Targets frontier AI model developers with high training costs, mandating safety policies and risk-mitigation frameworks, and prohibiting deployment of certain AI models. Violations could reach $10 million for a first offense and $30 million for repeat offenses. Pending Governor Hochul's signature."
  },
  {
    id: "tx-traiga",
    name: "Texas Responsible AI Governance Act (TRAIGA, HB 149)",
    state: "Texas",
    issue: "High-Risk AI Systems",
    effectiveDate: "2026-01-01",
    status: "Enacted",
    description: "Applies to developers and deployers of AI systems conducting business in Texas. Prohibits AI systems designed for 'restricted purposes' including encouraging self-harm, enabling unlawful discrimination, infringing constitutional rights, or generating CSAM. Provides affirmative defenses for compliance with NIST AI RMF. Penalties range from $10,000–$200,000 per violation, plus daily fines for continuing violations."
  },
  {
    id: "ut-ai-policy-act",
    name: "Utah AI Policy Act (SB 149 / SB 226)",
    state: "Utah",
    issue: "Transparency & Disclosure",
    effectiveDate: "2024-05-01",
    status: "Enacted",
    description: "Utah was the first state to enact major AI consumer protection legislation. As amended by SB 226 in 2025, requires entities using generative AI to interact with consumers to disclose AI use when directly asked or during high-risk interactions involving health, financial, or biometric data. Provides a safe harbor for entities that disclose AI use at the outset. Effective until July 1, 2027 per SB 332."
  },
  {
    id: "tn-elvis-act",
    name: "Tennessee ELVIS Act",
    state: "Tennessee",
    issue: "Deepfakes & Synthetic Media",
    effectiveDate: "2024-07-01",
    status: "Enacted",
    description: "The Ensuring Likeness Voice and Image Security Act was the first comprehensive state law protecting musicians and individuals from unauthorized AI voice cloning. Expands Tennessee's right of publicity law to explicitly protect voice against AI-generated replicas. Defines 'voice' broadly as any sound readily identifiable and attributable to an individual. Establishes civil and criminal penalties for unauthorized AI voice replication."
  },
  {
    id: "wa-sb-5827",
    name: "Washington Automated Decision System Anti-Discrimination (SB 5827)",
    state: "Washington",
    issue: "Automated Decision-Making",
    effectiveDate: "2023-07-23",
    status: "Enacted",
    description: "Prohibits covered entities from discriminating against individuals through automated decision systems based on protected characteristics. Requires entities to make reasonable efforts to test automated systems for algorithmic discrimination and establishes frameworks for transparency and accountability in automated decision-making."
  },
  {
    id: "mi-deepfakes-package",
    name: "Michigan Election Deepfake Package (HB 5141/5143/5144/5145)",
    state: "Michigan",
    issue: "Deepfakes & Synthetic Media",
    effectiveDate: "2024-02-13",
    status: "Enacted",
    description: "A four-bill package requiring disclaimers on AI-generated political advertising and prohibiting deepfake political content within 90 days of an election unless clearly disclosed. Focuses on election integrity and protecting voters from synthetic media manipulation in political campaigns."
  },
  {
    id: "il-ai-psychotherapy",
    name: "Illinois AI Psychotherapy Restrictions",
    state: "Illinois",
    issue: "Healthcare AI",
    effectiveDate: "2025-01-04",
    status: "Enacted",
    description: "Bars unlicensed or 'unregulated' AI systems from providing psychotherapy and restricts how licensed professionals may use AI in therapeutic settings. AI may only be used for limited support functions, only with written disclosure and consent, and may never make therapeutic decisions, interact directly with clients, detect emotions, or generate treatment plans without human review. Exemptions apply for religious counseling, peer support, and public self-help materials."
  }
];

// ─── STATE ───────────────────────────────────────────────────────────────────
let allLaws = [...SEED_LAWS];
let filteredLaws = [...allLaws];
let currentTab = "by-state";
let apiKey = sessionStorage.getItem("aiTrackerApiKey") || null;

// ─── DOM REFS ─────────────────────────────────────────────────────────────────
const searchInput = document.getElementById("searchInput");
const searchCount = document.getElementById("searchCount");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");
const footerUpdate = document.getElementById("footerUpdate");

// ─── UTILITIES ───────────────────────────────────────────────────────────────
function setStatus(state, msg) {
  statusDot.className = "status-dot " + state;
  statusText.textContent = msg;
}

function statusBadgeClass(status) {
  if (status === "Enacted") return "badge-enacted";
  if (status === "Pending") return "badge-pending";
  return "badge-proposed";
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return escapeHtml(text).replace(re, "<mark>$1</mark>");
}

function formatDate(dateStr) {
  if (!dateStr) return "TBD";
  try {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return dateStr;
  }
}

// ─── RENDER LAW CARD ─────────────────────────────────────────────────────────
function renderCard(law, query = "") {
  const isNew = law.isNew ? ' new-law' : '';
  return `
    <div class="law-card${isNew}" id="card-${law.id}">
      <div class="card-top">
        <div class="card-name">${highlightText(law.name, query)}</div>
        <div class="card-badges">
          ${law.isNew ? '<span class="badge badge-new">🆕 Newly Added</span>' : ''}
          <span class="badge ${statusBadgeClass(law.status)}">${escapeHtml(law.status)}</span>
          <span class="badge badge-state">${escapeHtml(law.state)}</span>
        </div>
      </div>
      <div class="card-meta">
        ${escapeHtml(law.issue)} &nbsp;·&nbsp; Effective: ${formatDate(law.effectiveDate)}
      </div>
      <div class="card-desc">${highlightText(law.description, query)}</div>
    </div>
  `;
}

// ─── RENDER BY STATE ─────────────────────────────────────────────────────────
function renderByState(laws, query) {
  const grouped = {};
  laws.forEach(l => {
    if (!grouped[l.state]) grouped[l.state] = [];
    grouped[l.state].push(l);
  });
  const sorted = Object.keys(grouped).sort();
  if (!sorted.length) return '<div class="empty-state">No laws match your search.</div>';
  return sorted.map(state => {
    const items = grouped[state];
    return `
      <div class="group-block">
        <div class="group-header" onclick="toggleGroup(this)">
          <div class="group-title">
            ${escapeHtml(state)}
            <span class="group-count">${items.length} law${items.length !== 1 ? 's' : ''}</span>
          </div>
          <span class="group-chevron">›</span>
        </div>
        <div class="group-body">
          ${items.map(l => renderCard(l, query)).join('')}
        </div>
      </div>
    `;
  }).join('');
}

// ─── RENDER BY ISSUE ─────────────────────────────────────────────────────────
function renderByIssue(laws, query) {
  const grouped = {};
  laws.forEach(l => {
    if (!grouped[l.issue]) grouped[l.issue] = [];
    grouped[l.issue].push(l);
  });
  const sorted = Object.keys(grouped).sort();
  if (!sorted.length) return '<div class="empty-state">No laws match your search.</div>';
  return sorted.map(issue => {
    const items = grouped[issue];
    return `
      <div class="group-block">
        <div class="group-header" onclick="toggleGroup(this)">
          <div class="group-title">
            ${escapeHtml(issue)}
            <span class="group-count">${items.length} law${items.length !== 1 ? 's' : ''}</span>
          </div>
          <span class="group-chevron">›</span>
        </div>
        <div class="group-body">
          ${items.map(l => renderCard(l, query)).join('')}
        </div>
      </div>
    `;
  }).join('');
}

// ─── RENDER BY DATE ───────────────────────────────────────────────────────────
function renderByDate(laws, query) {
  const sorted = [...laws].sort((a, b) => {
    if (!a.effectiveDate) return 1;
    if (!b.effectiveDate) return -1;
    return a.effectiveDate.localeCompare(b.effectiveDate);
  });
  if (!sorted.length) return '<div class="empty-state">No laws match your search.</div>';
  let lastYear = null;
  let html = '<div class="group-block"><div class="group-body">';
  sorted.forEach(l => {
    const yr = l.effectiveDate ? l.effectiveDate.substring(0, 4) : "TBD";
    if (yr !== lastYear) {
      html += `<div class="date-section-label">${yr}</div>`;
      lastYear = yr;
    }
    html += renderCard(l, query);
  });
  html += '</div></div>';
  return html;
}

// ─── TOGGLE GROUP ─────────────────────────────────────────────────────────────
window.toggleGroup = function(header) {
  header.classList.toggle("collapsed");
  const body = header.nextElementSibling;
  body.classList.toggle("collapsed");
};

// ─── RENDER ALL TABS ─────────────────────────────────────────────────────────
function renderAll(query = "") {
  const q = query.toLowerCase().trim();
  filteredLaws = q ? allLaws.filter(l =>
    l.name.toLowerCase().includes(q) ||
    l.state.toLowerCase().includes(q) ||
    l.issue.toLowerCase().includes(q) ||
    l.description.toLowerCase().includes(q) ||
    l.status.toLowerCase().includes(q)
  ) : [...allLaws];

  searchCount.textContent = q ? `${filteredLaws.length} result${filteredLaws.length !== 1 ? 's' : ''}` : `${allLaws.length} laws`;

  document.getElementById("stateGroups").innerHTML = renderByState(filteredLaws, q);
  document.getElementById("issueGroups").innerHTML = renderByIssue(filteredLaws, q);
  document.getElementById("dateList").innerHTML = renderByDate(filteredLaws, q);
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    currentTab = btn.dataset.tab;
  });
});

// ─── SEARCH ──────────────────────────────────────────────────────────────────
searchInput.addEventListener("input", () => renderAll(searchInput.value));

// ─── API KEY MODAL ────────────────────────────────────────────────────────────
const modal = document.getElementById("apiModal");
const apiKeyInput = document.getElementById("apiKeyInput");

document.getElementById("saveApiKey").addEventListener("click", () => {
  const key = apiKeyInput.value.trim();
  if (key && key.startsWith("sk-ant-")) {
    apiKey = key;
    sessionStorage.setItem("aiTrackerApiKey", key);
    modal.classList.add("hidden");
    fetchNewLaws();
  } else {
    apiKeyInput.style.borderColor = "#e05555";
    apiKeyInput.placeholder = "Must start with sk-ant-...";
  }
});

document.getElementById("skipApiKey").addEventListener("click", () => {
  modal.classList.add("hidden");
  setStatus("", "Offline mode — showing seed data only");
});

// ─── LIVE UPDATE VIA ANTHROPIC API ───────────────────────────────────────────
async function fetchNewLaws() {
  if (!apiKey) return;
  setStatus("loading", "Checking for new laws…");

  const knownIds = allLaws.map(l => l.id).join(", ");
  const knownNames = allLaws.map(l => l.name).join("; ");

  const prompt = `You are a legal research assistant tracking U.S. state AI legislation. 
  
The tracker already contains the following laws (do NOT return these): 
${knownNames}

Search the web for any additional U.S. state AI laws or significant AI regulations that have been enacted, signed, or advanced to a late pending stage. Focus on laws from 2023–2026 not already in the list above.

Return your findings as a valid JSON array only — no prose, no markdown, no backticks. Each object must have these exact keys:
- id: unique slug (e.g. "ca-ab-123")
- name: official law name including bill number
- state: full U.S. state name
- issue: one of [Automated Decision-Making, Biometric Data, Consumer Privacy, Deepfakes & Synthetic Media, Employment & HR, Generative AI, Healthcare AI, High-Risk AI Systems, Transparency & Disclosure, Other]
- effectiveDate: ISO date string (YYYY-MM-DD) or null
- status: "Enacted", "Pending", or "Proposed"
- description: 2–4 sentence summary of key prohibitions and requirements

If you find no new laws not already in the tracker, return an empty array: []`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        messages: [{ role: "user", content: prompt }]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const fullText = (data.content || [])
      .filter(b => b.type === "text")
      .map(b => b.text)
      .join("\n");

    // Extract JSON from response
    const jsonMatch = fullText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      setStatus("done", `Up to date — ${allLaws.length} laws tracked`);
      footerUpdate.textContent = `Last checked: ${new Date().toLocaleString()}`;
      return;
    }

    const newLaws = JSON.parse(jsonMatch[0]);

    if (!Array.isArray(newLaws) || newLaws.length === 0) {
      setStatus("done", `Up to date — ${allLaws.length} laws tracked`);
      footerUpdate.textContent = `Last checked: ${new Date().toLocaleString()}`;
      return;
    }

    // Filter out duplicates
    const existingIds = new Set(allLaws.map(l => l.id));
    const existingNames = new Set(allLaws.map(l => l.name.toLowerCase()));
    const toAdd = newLaws.filter(l =>
      l && l.id && l.name &&
      !existingIds.has(l.id) &&
      !existingNames.has(l.name.toLowerCase())
    ).map(l => ({ ...l, isNew: true }));

    if (toAdd.length > 0) {
      allLaws = [...allLaws, ...toAdd];
      renderAll(searchInput.value);
      setStatus("done", `Updated — ${toAdd.length} new law${toAdd.length !== 1 ? 's' : ''} added!`);
    } else {
      setStatus("done", `Up to date — ${allLaws.length} laws tracked`);
    }

    footerUpdate.textContent = `Last checked: ${new Date().toLocaleString()}`;

  } catch (err) {
    console.error("Live update failed:", err);
    setStatus("error", `Update failed: ${err.message}`);
    footerUpdate.textContent = `Update failed at ${new Date().toLocaleString()}`;
  }
}

// ─── COMPLIANCE CHECKER ───────────────────────────────────────────────────────
document.getElementById("checkBtn").addEventListener("click", async () => {
  const toolName = document.getElementById("toolName").value.trim();
  const toolDesc = document.getElementById("toolDesc").value.trim();
  const checkerKey = document.getElementById("apiKeyChecker").value.trim() || apiKey;
  const resultsEl = document.getElementById("checkerResults");
  const btn = document.getElementById("checkBtn");

  if (!toolName || !toolDesc) {
    alert("Please enter both a tool name and description.");
    return;
  }

  if (!checkerKey) {
    alert("Please enter an Anthropic API key to use the Compliance Checker.");
    return;
  }

  if (checkerKey.startsWith("sk-ant-")) {
    apiKey = checkerKey;
    sessionStorage.setItem("aiTrackerApiKey", checkerKey);
  }

  resultsEl.classList.remove("hidden");
  resultsEl.innerHTML = `
    <div class="results-header">Analyzing: ${escapeHtml(toolName)}</div>
    <div class="results-loading">⟳ Running compliance analysis against ${allLaws.length} tracked laws…</div>
  `;
  btn.disabled = true;

  const lawSummaries = allLaws.map(l =>
    `[${l.id}] ${l.name} (${l.state}, ${l.status}, effective ${l.effectiveDate || 'TBD'}): ${l.description}`
  ).join("\n\n");

  const prompt = `You are an AI compliance attorney analyzing a software tool against U.S. state AI laws.

TOOL NAME: ${toolName}

TOOL DESCRIPTION: ${toolDesc}

STATE AI LAWS IN TRACKER:
${lawSummaries}

Analyze this tool against every law listed and produce a structured compliance report. For each applicable law, explain:
1. Why the law applies to this tool
2. What specific obligations or prohibitions are triggered
3. What compliance actions may be required

Format your response clearly with headers for each applicable law, using the law name. Group them by severity: High Relevance, Moderate Relevance, Low Relevance / Monitoring Only.

End with a brief Executive Summary of the most critical compliance priorities.

Be thorough and specific. If a law clearly does NOT apply, omit it.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 3000,
        messages: [{ role: "user", content: prompt }]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = (data.content || [])
      .filter(b => b.type === "text")
      .map(b => b.text)
      .join("\n");

    // Convert markdown-ish headings to styled HTML
    const formatted = escapeHtml(text)
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h3>$1</h3>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');

    resultsEl.innerHTML = `
      <div class="results-header">Compliance Report — ${escapeHtml(toolName)} — ${new Date().toLocaleDateString()}</div>
      <div class="results-body">${formatted}</div>
    `;
  } catch (err) {
    resultsEl.innerHTML = `
      <div class="results-header">Error</div>
      <div class="results-loading" style="color:#e05555">Analysis failed: ${escapeHtml(err.message)}</div>
    `;
  } finally {
    btn.disabled = false;
  }
});

// ─── INIT ─────────────────────────────────────────────────────────────────────
function init() {
  renderAll();
  setStatus("", `${allLaws.length} laws loaded`);
  searchCount.textContent = `${allLaws.length} laws`;

  // Show API modal if no key saved
  if (!apiKey) {
    setTimeout(() => {
      modal.classList.remove("hidden");
    }, 600);
  } else {
    fetchNewLaws();
  }
}

init();
