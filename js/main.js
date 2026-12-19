const WA_NUMBER = "26772706831";

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  initCalculator();
  initQuoteForm();
});

function initCalculator() {
  const form = document.getElementById("pumpCalcForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const depth = Number(document.getElementById("depth").value);
    const elevation = Number(document.getElementById("elevation").value);
    const litres = Number(document.getElementById("litres").value);

    const totalHead = depth + elevation + 8; // +8m friction allowance
    let pump = "0.75kW Submersible DC";
    let panels = "2 × 550W Mono";
    let est = "P24,500 – P29,000";

    if (totalHead > 85 || litres > 12000) {
      pump = "2.2kW Helical Rotor Solar";
      panels = "6 × 550W Mono";
      est = "P52,000 – P64,000";
    } else if (totalHead > 45 || litres > 6000) {
      pump = "1.5kW Submersible AC/DC";
      panels = "4 × 550W Mono";
      est = "P36,000 – P44,000";
    }

    document.getElementById("outHead").textContent = `${totalHead} m`;
    document.getElementById("outPump").textContent = pump;
    document.getElementById("outPanels").textContent = panels;
    document.getElementById("outEst").textContent = est;

    const waBtn = document.getElementById("calcWaBtn");
    const msg = `Kgalagadi Flow Quote Request%0ABorehole Depth: ${depth}m%0AElevation: ${elevation}m%0ADaily Water: ${litres}L%0AEst. Kit: ${pump} (${panels})`;
    waBtn.href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  });
}

function initQuoteForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const text =
      `Kgalagadi Flow Site Quote%0A` +
      `Name: ${encodeURIComponent(data.get("name"))}%0A` +
      `Location: ${encodeURIComponent(data.get("location"))}%0A` +
      `System: ${encodeURIComponent(data.get("system"))}%0A` +
      `Notes: ${encodeURIComponent(data.get("notes"))}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
    form.reset();
  });
}
