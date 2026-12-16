const healthData = {
  GAMEA: {
    title: "Red Integrada de Salud Municipal — G.A.M.E.A. (El Alto)",
    desc: "Interoperabilidad entre 58 Centros de 1.er Nivel, 13 Centros 24h y Hospitales de 2.º Nivel (SUS + Blockchain).",
    hospitals: [
      { name: "Hospital Municipal Boliviano Holandés", net: "Red Holandés", beds: "82%", status: "Disponible (6 camas UCI)" },
      { name: "Hospital Municipal Boliviano Coreano", net: "Red Corea", beds: "76%", status: "Disponible (11 camas)" },
      { name: "Hospital Municipal Los Andes", net: "Red Los Andes", beds: "68%", status: "Óptimo (14 camas)" },
      { name: "Hospital 2.º Nivel Senkata (Distrito 8)", net: "Red Senkata", beds: "71%", status: "Operativo 24/7" }
    ],
    pharmacy: [
      { lot: "0x91a...f20", item: "Amoxicilina + Ácido Clavulánico (Pediatría)", stock: "88%", alert: "Stock Óptimo" },
      { lot: "0x44c...b18", item: "Ibuprofeno / Paracetamol Jarabe SUS", stock: "34%", alert: "Alerta IA: Reponer en 15 días" },
      { lot: "0x72e...c91", item: "Insumos Oxígeno y Nebulización IRAs", stock: "92%", alert: "Verificado Blockchain" }
    ],
    centers: ["C.S. Integral Villa Adela (D3)", "C.S. Integral 1.º de Mayo (D1)", "C.S. Integral Río Seco (D4)", "C.S. Senkata 24h (D8)"]
  },
  GAMLP: {
    title: "Red Integrada de Salud Municipal — G.A.M.L.P. (La Paz)",
    desc: "Conexión en tiempo real de Hospitales Municipales de Segundo Nivel y Centros de Salud en los 9 Macrodistritos.",
    hospitals: [
      { name: "Hospital Municipal La Portada", net: "Max Paredes", beds: "79%", status: "Disponible (8 camas)" },
      { name: "Hospital Municipal Cotahuma", net: "Cotahuma", beds: "74%", status: "Disponible (9 camas)" },
      { name: "Hospital Municipal Los Pinos", net: "Macrodistrito Sur", beds: "65%", status: "Óptimo (15 camas)" },
      { name: "Hospital Municipal La Merced", net: "Periférica", beds: "72%", status: "Operativo 24/7" }
    ],
    pharmacy: [
      { lot: "0x83b...a12", item: "Salbutamol Inhalador + Aerocámaras SUS", stock: "85%", alert: "Stock Óptimo" },
      { lot: "0x19f...e44", item: "Sales de Rehidratación y Antibióticos", stock: "39%", alert: "Alerta IA: Compra Preventiva" },
      { lot: "0x65d...902", item: "Reactivos Laboratorio Clínico 24h", stock: "94%", alert: "Verificado Blockchain" }
    ],
    centers: ["C.S. Integral San Antonio", "C.S. El Tejar (Max Paredes)", "C.S. Bella Vista (Sur)", "C.S. Mallasa 24h"]
  }
};

function renderHealthModule(muniKey) {
  const h = healthData[muniKey] || healthData.GAMEA;
  const titleEl = document.getElementById("health-panel-title");
  if (!titleEl) return;
  titleEl.textContent = h.title;
  document.getElementById("health-panel-desc").textContent = h.desc;
  document.getElementById("health-hospitals-grid").innerHTML = h.hospitals.map((hosp) => `
    <div class="district-card">
      <h5>🏥 ${hosp.name}</h5>
      <p>${hosp.net} • <strong>${hosp.status}</strong></p>
      <div class="progress-bar-wrap"><div class="progress-bar" style="width:${hosp.beds};"></div></div>
      <div class="catastro-stats"><span>Ocupación camas</span><strong class="cyan">${hosp.beds}</strong></div>
    </div>
  `).join("");
  document.getElementById("health-pharmacy-body").innerHTML = h.pharmacy.map((p) => `
    <tr>
      <td><span class="hash-code">${p.lot}</span></td>
      <td><strong>${p.item}</strong></td>
      <td>${p.stock}</td>
      <td><span class="status-badge">${p.alert}</span></td>
    </tr>
  `).join("");
  document.getElementById("health-center-select").innerHTML = h.centers.map((c) => `<option value="${c}">${c}</option>`).join("");
}

function bookZeroQueueAppointment(e) {
  e.preventDefault();
  const center = document.getElementById("health-center-select").value;
  const specialty = document.getElementById("health-specialty").value;
  const patient = document.getElementById("health-patient-name").value.trim() || "Vecino SUS";
  const code = "CITA-" + Math.floor(1000 + Math.random() * 9000);
  const res = document.getElementById("health-ticket-result");
  res.style.display = "block";
  res.innerHTML = `✅ <strong>Ficha Cero Filas Emitida (${code}):</strong> Paciente <strong>${patient}</strong> agendado en <strong>${center}</strong> (${specialty}) hoy a las <strong>10:30 AM</strong>. Pre-triaje IA enviado al médico y receta SUS pre-reservada.`;
  showToast(`Turno médico digital ${code} confirmado sin filas`);
}
