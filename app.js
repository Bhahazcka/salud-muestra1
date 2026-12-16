let currentMuniKey = "GAMEA";

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  switchMunicipality("GAMEA");
});

function switchMunicipality(key) {
  currentMuniKey = key;
  const m = window.municipalities[key];
  document.getElementById("hero-pill").textContent = m.pill;
  document.getElementById("hero-title").innerHTML = m.titleHTML;
  document.getElementById("hero-desc").textContent = m.desc;
  document.getElementById("btn-audit").textContent = m.auditBtn;
  document.getElementById("kpi-poa").textContent = m.poa;
  document.getElementById("kpi-poa-sub").textContent = m.poaSub;
  document.getElementById("kpi-blocks").textContent = m.blocks.toLocaleString("en-US");
  document.getElementById("kpi-ai-label").textContent = m.aiLabel;
  document.getElementById("kpi-ai").textContent = m.aiCount;
  document.getElementById("kpi-rev-label").textContent = m.revLabel;
  document.getElementById("kpi-rev").textContent = m.revVal;
  document.getElementById("core-subtitle").textContent = m.coreSub;
  document.getElementById("tab-ia-label").textContent = m.tabIa;
  document.getElementById("tab-dist-label").textContent = m.tabDist;
  document.getElementById("tab-cat-label").textContent = m.tabCat;
  document.getElementById("th-territory").textContent = m.thTerritory;
  document.getElementById("ia-panel-title").textContent = m.iaTitle;
  document.getElementById("ia-panel-desc").textContent = m.iaDesc;
  document.getElementById("chat-messages").innerHTML = `<div class="msg bot"><strong>${m.botName}:</strong> ${m.botWelcome}</div>`;
  document.getElementById("quick-prompts").innerHTML = m.prompts.map((p) => `<button onclick="sendQuickPrompt('${p.text}')">${p.label}</button>`).join("");
  document.getElementById("dist-panel-title").textContent = m.distTitle;
  document.getElementById("dist-panel-desc").textContent = m.distDesc;
  document.getElementById("district-filter").value = "ALL";
  document.getElementById("cat-panel-title").textContent = m.catTitle;
  document.getElementById("cat-bar-1").style.width = m.catBar1;
  document.getElementById("cat-stat-1").textContent = m.catStat1;
  document.getElementById("cat-pct-1").textContent = m.catPct1;
  document.getElementById("cat-card2-title").textContent = m.catCard2;
  document.getElementById("cat-bar-2").style.width = m.catBar2;
  document.getElementById("cat-stat-2").textContent = m.catStat2;
  document.getElementById("cat-pct-2").textContent = m.catPct2;
  document.getElementById("sim-title").textContent = m.simTitle;
  renderBlockchainTable();
  renderDistricts("ALL");
  updateRevenueProjection(document.getElementById("digital-rate").value);
  if (typeof renderHealthModule === "function") renderHealthModule(key);
  showToast(`Entorno cambiado a ${key === "GAMEA" ? "G.A.M.E.A. (El Alto)" : "G.A.M.L.P. (La Paz)"}`);
}

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`panel-${btn.getAttribute("data-tab")}`).classList.add("active");
    });
  });
}

function renderBlockchainTable() {
  document.getElementById("blockchain-table-body").innerHTML = window.municipalities[currentMuniKey].records.map((item) => `<tr><td><span class="hash-code">${item.hash}</span></td><td><strong>${item.project}</strong></td><td>${item.district}</td><td>Bs ${item.amount}</td><td><span class="status-badge">✔ ${item.status}</span></td></tr>`).join("");
}

function addNewBlock() {
  const m = window.municipalities[currentMuniKey];
  const pick = m.sampleAdds[Math.floor(Math.random() * m.sampleAdds.length)];
  const randomHex = "0x" + Math.random().toString(16).substring(2, 6) + "..." + Math.random().toString(16).substring(2, 6);
  m.records.unshift({ hash: randomHex, project: pick.project, district: pick.district, amount: pick.amount, status: "Verificado" });
  m.blocks += 1;
  renderBlockchainTable();
  document.getElementById("kpi-blocks").textContent = m.blocks.toLocaleString("en-US");
  showToast(`Bloque sellado: ${randomHex}`);
}

function handleChatSubmit(e) {
  e.preventDefault();
  const i = document.getElementById("chat-input");
  const t = i.value.trim();
  if (!t) return;
  appendMessage(t, "user");
  i.value = "";
  setTimeout(() => appendMessage(generateMunicipalAIReply(t), "bot"), 350);
}

function sendQuickPrompt(t) {
  appendMessage(t, "user");
  setTimeout(() => appendMessage(generateMunicipalAIReply(t), "bot"), 300);
}

function appendMessage(text, sender) {
  const c = document.getElementById("chat-messages");
  const d = document.createElement("div");
  d.className = `msg ${sender}`;
  d.innerHTML = sender === "bot" ? `<strong>${window.municipalities[currentMuniKey].botName}:</strong> ${text}` : text;
  c.appendChild(d);
  c.scrollTop = c.scrollHeight;
}

function generateMunicipalAIReply(query) {
  const q = query.toLowerCase();
  const isLP = currentMuniKey === "GAMLP";
  if (q.includes("sisco") || q.includes("sitram") || q.includes("trámite")) return isLP ? "SITRAM activo: Trámite #SIT-2027-8912 aprobado con firma digital." : "SISCO activo: Hoja de ruta #HR-2027-4819 aprobada en Catastro.";
  if (q.includes("ruat") || q.includes("qr") || q.includes("atm")) return isLP ? "Proforma ATM / RUAT generada con descuento vigente y código QR." : "Proforma RUAT / DATM generada con 15% de descuento por pronto pago y QR.";
  return isLP ? "Consulta procesada vía SITRAM digital hacia el G.A.M.L.P." : "Consulta procesada vía SISCO digital hacia el G.A.M.E.A.";
}

function renderDistricts(filterCode) {
  const list = window.municipalities[currentMuniKey].territories;
  const filtered = filterCode === "ALL" ? list : list.filter((d) => d.type === filterCode);
  document.getElementById("districts-grid").innerHTML = filtered.map((d) => `<div class="district-card"><h5>${d.name}</h5><p>${d.work}</p><div class="progress-bar-wrap"><div class="progress-bar green-bg" style="width: ${d.progress}%;"></div></div><div class="catastro-stats"><span>Ejecución POA (${d.type})</span><strong class="green">${d.progress}%</strong></div></div>`).join("");
}

function filterDistricts() { renderDistricts(document.getElementById("district-filter").value); }

function updateRevenueProjection(rate) {
  document.getElementById("digital-rate-label").textContent = `${rate}% Interoperabilidad`;
  const estimated = Math.round(window.municipalities[currentMuniKey].baseRev + (rate / 100) * 14000000);
  document.getElementById("projected-bs").textContent = `Bs ${estimated.toLocaleString("en-US")}`;
}

function scrollToSection(id) { document.getElementById(id).scrollIntoView({ behavior: "smooth" }); }
function simulateAuditRun() { showToast(window.municipalities[currentMuniKey].auditToast); }
function showToast(message) { const t = document.getElementById("toast"); t.textContent = message; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 3200); }
