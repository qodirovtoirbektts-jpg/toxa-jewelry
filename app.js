// Maison Toxa Haute Joaillerie Interactive App Logic

document.addEventListener('DOMContentLoaded', () => {
  // Bespoke Ring Customizer
  let selectedCutPrice = 0;
  let selectedCutName = "Round Brilliant";
  let selectedCarat = 2.0;
  let selectedMetalPrice = 1200;
  let selectedMetalName = "950 Pure Platinum";

  const cutBtns = document.querySelectorAll('#cutGrid .cut-btn');
  const caratSlider = document.getElementById('caratSlider');
  const caratDisplay = document.getElementById('caratDisplay');
  const metalBtns = document.querySelectorAll('#metalGroup .metal-btn');

  const customPriceDisplay = document.getElementById('customPriceDisplay');
  const summaryCut = document.getElementById('summaryCut');
  const summaryCarat = document.getElementById('summaryCarat');
  const summaryMetal = document.getElementById('summaryMetal');

  function updateCustomPrice() {
    // Diamond base pricing model: carat^2 * base factor
    const baseDiamondPrice = Math.round(Math.pow(selectedCarat, 1.8) * 3200);
    const totalPrice = baseDiamondPrice + selectedCutPrice + selectedMetalPrice;

    if (customPriceDisplay) {
      customPriceDisplay.textContent = `$${totalPrice.toLocaleString()}`;
    }
    if (summaryCut) summaryCut.textContent = selectedCutName;
    if (summaryCarat) summaryCarat.textContent = `${selectedCarat.toFixed(2)} Carats`;
    if (summaryMetal) summaryMetal.textContent = selectedMetalName;
  }

  // Cut buttons
  cutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cutBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedCutPrice = parseInt(btn.getAttribute('data-price')) || 0;
      selectedCutName = btn.querySelector('strong')?.textContent || 'Round';
      updateCustomPrice();
    });
  });

  // Carat slider
  if (caratSlider) {
    caratSlider.addEventListener('input', (e) => {
      selectedCarat = parseFloat(e.target.value) || 2.0;
      if (caratDisplay) caratDisplay.textContent = `${selectedCarat.toFixed(2)} Carats`;
      updateCustomPrice();
    });
  }

  // Metal buttons
  metalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      metalBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedMetalPrice = parseInt(btn.getAttribute('data-metal-price')) || 1200;
      selectedMetalName = btn.getAttribute('data-name');
      updateCustomPrice();
    });
  });

  // Size Guide Modal
  const sizeGuideBtn = document.getElementById('sizeGuideBtn');
  const sizeGuideModal = document.getElementById('sizeGuideModal');
  const closeSizeGuideBtn = document.getElementById('closeSizeGuideBtn');

  if (sizeGuideBtn && sizeGuideModal) {
    sizeGuideBtn.addEventListener('click', () => {
      sizeGuideModal.classList.add('active');
    });
  }

  if (closeSizeGuideBtn && sizeGuideModal) {
    closeSizeGuideBtn.addEventListener('click', () => {
      sizeGuideModal.classList.remove('active');
    });
  }

  // Concierge Form
  const conciergeForm = document.getElementById('conciergeForm');
  const conciergeFeedback = document.getElementById('conciergeFeedback');
  if (conciergeForm) {
    conciergeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('vipName').value;
      conciergeFeedback.textContent = `Chère/Cher ${name}, your private viewing appointment has been registered. Our salon director will confirm your private salon invitation via encrypted email.`;
      conciergeForm.reset();
    });
  }

  // Reserve creation button
  const reserveRingBtn = document.getElementById('reserveRingBtn');
  if (reserveRingBtn) {
    reserveRingBtn.addEventListener('click', () => {
      alert(`Bespoke creation reserved! ${selectedCarat.toFixed(2)}ct ${selectedCutName} in ${selectedMetalName}. Total estimate: ${customPriceDisplay.textContent}. Our master goldsmith will begin 3D wax modeling.`);
    });
  }
});
