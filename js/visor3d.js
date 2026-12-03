/**
 * QUIMI-K · Visor molecular 3D y reacciones entre elementos.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= 🌐 3DMOL.JS Y REACCIONES QUÍMICAS 3D (SECCIÓN 14) =================
  viewer3Dmol: null,

  current3dStyle: 'ball_stick',

  is3dSpinning: true,

  currentReactionKey: 'custom',

  selectedSlot: 'A',

  currentElementA: 'Na',

  currentElementB: 'Cl',

  reaction3dCatalog: {
    'reaction-h2o': {
      title: 'Síntesis de Agua',
      equation: '2H₂ (g) + O₂ (g) ➔ 2H₂O (l)',
      r1: '2 H₂ (g)',
      r1Meta: 'Gas Hidrógeno (EN: 2.20)',
      r2: 'O₂ (g)',
      r2Meta: 'Gas Oxígeno (EN: 3.44)',
      prod: '2 H₂O (l)',
      prodMeta: 'Agua Líquida (Masa: 36.03 g)',
      deltaEn: 'ΔEN = 1.24 (Pauling)',
      bondType: 'Covalente Polar',
      massConservation: '36.03 g ➔ 36.03 g (Conserva masa)',
      geometry: 'Angular (104.5°)',
      hybridization: 'sp³ con 2 pares solitarios',
      dipole: 'μ = 1.85 D (Molécula Polar)',
      mass: '18.015 g/mol',
      explanation: 'Los enlaces simples H-H y el doble enlace O=O se rompen al alcanzar la energía de activación. Los átomos se reorganizan en pares O-H formando moléculas de agua con ángulo de 104.5° y dipolo permanente.',
      pubchemName: 'water',
      reactantsSdf: `
  3Dmol    Reactants
H2_and_O2
  6  3  0  0  0  0  0  0  0  0999 V2000
   -3.2000    1.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4500    1.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2000   -1.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4500   -1.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5000    0.0000    0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.5000    0.0000   -0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  3  4  1  0     0  0
  5  6  2  0     0  0
M  END
$$$$`,
      productSdf: `
  3Dmol    Product
2H2O
  6  4  0  0  0  0  0  0  0  0999 V2000
   -1.6000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6000    0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6000   -0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.6000    0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6000   -0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  1  3  1  0     0  0
  4  5  1  0     0  0
  4  6  1  0     0  0
M  END
$$$$`
    },
    'reaction-nacl': {
      title: 'Formación de Sal Común',
      equation: '2Na (s) + Cl₂ (g) ➔ 2NaCl (s)',
      r1: '2 Na (s)',
      r1Meta: 'Sodio metálico (EN: 0.93)',
      r2: 'Cl₂ (g)',
      r2Meta: 'Gas Cloro (EN: 3.16)',
      prod: '2 NaCl (s)',
      prodMeta: 'Cloruro de Sodio (Sal Común)',
      deltaEn: 'ΔEN = 2.23 (≥ 2.0)',
      bondType: 'Iónico (Transferencia)',
      massConservation: '116.88 g ➔ 116.88 g (Conserva masa)',
      geometry: 'Red Cristalina Cúbica (FCC)',
      hybridization: 'Enlace Iónico Coulombic',
      dipole: 'μ = 9.0 D (Atracción iónica)',
      mass: '58.44 g/mol',
      explanation: 'El átomo de Sodio cede completamente su único electrón de valencia (3s¹) al átomo de Cloro (3s² 3p⁵), formándose los iones Na⁺ y Cl⁻ fuertemente atraídos electrostáticamente en una red cúbica.',
      pubchemName: 'sodium chloride',
      reactantsSdf: `
  3Dmol    Reactants
Na_and_Cl2
  4  1  0  0  0  0  0  0  0  0999 V2000
   -3.0000    1.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
   -3.0000   -1.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
    2.5000    0.0000    0.9900 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    2.5000    0.0000   -0.9900 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  3  4  1  0     0  0
M  END
$$$$`,
      productSdf: `
  3Dmol    Product
NaCl_Lattice
  8  12 0  0  0  0  0  0  0  0999 V2000
   -1.4000   -1.4000   -1.4000 Na  0  0  0  0  0  0  0  0  0  0  0  0
    1.4000   -1.4000   -1.4000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    1.4000    1.4000   -1.4000 Na  0  0  0  0  0  0  0  0  0  0  0  0
   -1.4000    1.4000   -1.4000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -1.4000   -1.4000    1.4000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    1.4000   -1.4000    1.4000 Na  0  0  0  0  0  0  0  0  0  0  0  0
    1.4000    1.4000    1.4000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -1.4000    1.4000    1.4000 Na  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  2  3  1  0     0  0
  3  4  1  0     0  0
  4  1  1  0     0  0
  5  6  1  0     0  0
  6  7  1  0     0  0
  7  8  1  0     0  0
  8  5  1  0     0  0
  1  5  1  0     0  0
  2  6  1  0     0  0
  3  7  1  0     0  0
  4  8  1  0     0  0
M  END
$$$$`
    },
    'reaction-ch4-combustion': {
      title: 'Combustión de Metano',
      equation: 'CH₄ (g) + 2O₂ (g) ➔ CO₂ (g) + 2H₂O (g)',
      r1: 'CH₄ (g)',
      r1Meta: 'Gas Metano (EN C: 2.55)',
      r2: '2 O₂ (g)',
      r2Meta: 'Gas Oxígeno (Comburente)',
      prod: 'CO₂ + 2H₂O',
      prodMeta: 'Dióxido de Carbono + Vapor',
      deltaEn: 'ΔEN = 0.35 / 1.24',
      bondType: 'Covalente (Exotérmica)',
      massConservation: '80.05 g ➔ 80.05 g (Conserva masa)',
      geometry: 'Lineal (CO₂) & Angular (H₂O)',
      hybridization: 'sp (CO₂) y sp³ (H₂O)',
      dipole: 'μ = 0 D (CO₂) / μ = 1.85 D (H₂O)',
      mass: '44.01 g/mol (CO₂)',
      explanation: 'Reacción de combustión altamente exotérmica. Los 4 enlaces C-H y los 2 enlaces O=O se rompen y se reorganizan en dos enlaces dobles C=O lineales y 4 enlaces O-H angulares.',
      pubchemName: 'carbon dioxide',
      reactantsSdf: `
  3Dmol    Reactants
CH4_and_2O2
  9  6  0  0  0  0  0  0  0  0999 V2000
   -2.5000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5000    1.0900    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4700   -0.3600    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0100   -0.3600    0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0100   -0.3600   -0.8900 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    1.2000    0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    1.2000   -0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000   -1.2000    0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000   -1.2000   -0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  1  3  1  0     0  0
  1  4  1  0     0  0
  1  5  1  0     0  0
  6  7  2  0     0  0
  8  9  2  0     0  0
M  END
$$$$`,
      productSdf: `
  3Dmol    Product
CO2_and_H2O
  9  6  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.1600    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -1.1600    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5000    0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5000   -0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.5000    0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5000   -0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0     0  0
  1  3  2  0     0  0
  4  5  1  0     0  0
  4  6  1  0     0  0
  7  8  1  0     0  0
  7  9  1  0     0  0
M  END
$$$$`
    },
    'reaction-co2': {
      title: 'Formación de Dióxido de Carbono',
      equation: 'C (s) + O₂ (g) ➔ CO₂ (g)',
      r1: 'C (s)',
      r1Meta: 'Carbono sólido (EN: 2.55)',
      r2: 'O₂ (g)',
      r2Meta: 'Gas Oxígeno (EN: 3.44)',
      prod: 'CO₂ (g)',
      prodMeta: 'Dióxido de Carbono (44.01 g/mol)',
      deltaEn: 'ΔEN = 0.89 (Pauling)',
      bondType: 'Covalente Polar Doble',
      massConservation: '44.01 g ➔ 44.01 g (Conserva masa)',
      geometry: 'Lineal (180.0°)',
      hybridization: 'sp (Geometría lineal)',
      dipole: 'μ = 0 D (Molécula Apolar)',
      mass: '44.01 g/mol',
      explanation: 'El átomo central de Carbono comparte dos pares de electrones con cada átomo de Oxígeno (O=C=O). Por ser perfectamente simétrica a 180°, los vectores de dipolo se anulan exactamente.',
      pubchemName: 'carbon dioxide',
      reactantsSdf: `
  3Dmol    Reactants
C_and_O2
  3  1  0  0  0  0  0  0  0  0999 V2000
   -2.5000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000    0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000   -0.6000 O   0  0  0  0  0  0  0  0  0  0  0  0
  2  3  2  0     0  0
M  END
$$$$`,
      productSdf: `
  3Dmol    Product
CO2
  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.1600    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -1.1600    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0     0  0
  1  3  2  0     0  0
M  END
$$$$`
    },
    'reaction-nh3': {
      title: 'Síntesis de Amoníaco',
      equation: 'N₂ (g) + 3H₂ (g) ➔ 2NH₃ (g)',
      r1: 'N₂ (g)',
      r1Meta: 'Triple enlace N≡N (EN: 3.04)',
      r2: '3 H₂ (g)',
      r2Meta: 'Gas Hidrógeno (EN: 2.20)',
      prod: '2 NH₃ (g)',
      prodMeta: 'Amoníaco (34.06 g)',
      deltaEn: 'ΔEN = 0.84 (Pauling)',
      bondType: 'Covalente Polar',
      massConservation: '34.06 g ➔ 34.06 g (Conserva masa)',
      geometry: 'Pirámide Trigonal (107.8°)',
      hybridization: 'sp³ con 1 par libre',
      dipole: 'μ = 1.47 D (Polar)',
      mass: '17.031 g/mol',
      explanation: 'El triple enlace inerte del N₂ se disocia con ayuda de catalizadores a alta presión. Los electrones del nitrógeno forman 3 enlaces simples N-H con 1 par no compartido en la cúspide.',
      pubchemName: 'ammonia',
      reactantsSdf: `
  3Dmol    Reactants
N2_and_3H2
  8  4  0  0  0  0  0  0  0  0999 V2000
   -2.5000    0.0000    0.5500 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5000    0.0000   -0.5500 N   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    1.2000    0.3700 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    1.2000   -0.3700 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000    0.3700 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000   -0.3700 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000   -1.2000    0.3700 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000   -1.2000   -0.3700 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  3  0     0  0
  3  4  1  0     0  0
  5  6  1  0     0  0
  7  8  1  0     0  0
M  END
$$$$`,
      productSdf: `
  3Dmol    Product
2NH3
  8  6  0  0  0  0  0  0  0  0999 V2000
   -1.6000    0.0000    0.1160 N   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6000    0.9400   -0.2700 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7800   -0.4700   -0.2700 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4200   -0.4700   -0.2700 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6000    0.0000    0.1160 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.6000    0.9400   -0.2700 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4200   -0.4700   -0.2700 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7800   -0.4700   -0.2700 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  1  3  1  0     0  0
  1  4  1  0     0  0
  5  6  1  0     0  0
  5  7  1  0     0  0
  5  8  1  0     0  0
M  END
$$$$`
    },
    'reaction-neutralization': {
      title: 'Neutralización Ácido-Base',
      equation: 'HCl (ac) + NaOH (ac) ➔ NaCl (ac) + H₂O (l)',
      r1: 'HCl (ac)',
      r1Meta: 'Ácido Clorhídrico (pH 1.0)',
      r2: 'NaOH (ac)',
      r2Meta: 'Hidróxido de Sodio (pH 13.0)',
      prod: 'NaCl + H₂O',
      prodMeta: 'Disolución Neutra (pH 7.0)',
      deltaEn: 'ΔEN = 0.96 / 2.23',
      bondType: 'Neutralización Acuosa',
      massConservation: '76.46 g ➔ 76.46 g (Conserva masa)',
      geometry: 'Solución Acuosa Neutra',
      hybridization: 'H⁺ + OH⁻ ➔ H₂O',
      dipole: 'Equilibrio Ácido-Base',
      mass: '58.44 + 18.01 g/mol',
      explanation: 'El protón ácido H⁺ reacciona con el anión hidróxido OH⁻ en una reacción rapidísima de transferencia protónica que produce agua líquida pura a pH 7.0.',
      pubchemName: 'water',
      reactantsSdf: `
  3Dmol    Reactants
HCl_and_NaOH
  5  2  0  0  0  0  0  0  0  0999 V2000
   -2.2000    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -3.4700    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
    3.4000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    4.1500    0.0000    0.4500 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  4  5  1  0     0  0
M  END
$$$$`,
      productSdf: `
  3Dmol    Product
NaCl_H2O
  5  3  0  0  0  0  0  0  0  0999 V2000
   -2.0000    0.0000    0.0000 Na  0  0  0  0  0  0  0  0  0  0  0  0
   -3.8000    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    2.0000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0000    0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0000   -0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  3  4  1  0     0  0
  3  5  1  0     0  0
M  END
$$$$`
    }
  },

  init3DmolViewer() {
    const container = document.getElementById('container3Dmol');
    if (!container) return;
    if (typeof $3Dmol !== 'undefined' && !this.viewer3Dmol) {
      try {
        this.viewer3Dmol = $3Dmol.createViewer(container, { backgroundColor: '#020617' });
        this.populateElementDropdowns();
        if (this.currentReactionKey === 'custom' || !this.currentReactionKey) {
          this.evaluateCurrentCustomCombination();
        } else {
          this.onSelectReactionPreset(this.currentReactionKey);
        }
      } catch (e) {
        console.warn('3Dmol init error:', e);
      }
    }
  },

  populateElementDropdowns() {
    const selA = document.getElementById('selectElementA');
    const selB = document.getElementById('selectElementB');
    if (!selA || !selB || typeof ReactionEngine === 'undefined') return;

    if (selA.options.length === 0 || selB.options.length === 0) {
      const optionsHtml = Object.values(ReactionEngine.elements)
        .map(el => `<option value="${el.symbol}">${el.symbol} - ${el.name} (Z=${el.z}, EN=${el.en})</option>`)
        .join('');
      selA.innerHTML = optionsHtml;
      selB.innerHTML = optionsHtml;
    }
    selA.value = this.currentElementA;
    selB.value = this.currentElementB;
  },

  setActiveElementSlot(slot) {
    this.selectedSlot = slot;
    const btnA = document.getElementById('btnSlotA');
    const btnB = document.getElementById('btnSlotB');
    const boxA = document.getElementById('boxElementA');
    const boxB = document.getElementById('boxElementB');
    const activeBadge = document.getElementById('activeSlotIndicatorBadge');

    if (slot === 'A') {
      if (activeBadge) {
        activeBadge.innerText = 'Ranura A';
        activeBadge.style.background = '#0284c7';
      }
      if (btnA) {
        btnA.innerText = 'Ranura A (Activa)';
        btnA.style.background = '#0284c7';
        btnA.style.borderColor = '#38bdf8';
        btnA.style.color = '#ffffff';
      }
      if (btnB) {
        btnB.innerText = 'Ranura B';
        btnB.style.background = '#1e293b';
        btnB.style.borderColor = '#475569';
        btnB.style.color = '#cbd5e1';
      }
      if (boxA) {
        boxA.style.border = '2px solid #38bdf8';
        boxA.style.boxShadow = '0 0 14px rgba(56, 189, 248, 0.45)';
      }
      if (boxB) {
        boxB.style.border = '1px solid #475569';
        boxB.style.boxShadow = 'none';
      }
    } else {
      if (activeBadge) {
        activeBadge.innerText = 'Ranura B';
        activeBadge.style.background = '#ef4444';
      }
      if (btnA) {
        btnA.innerText = 'Ranura A';
        btnA.style.background = '#1e293b';
        btnA.style.borderColor = '#475569';
        btnA.style.color = '#cbd5e1';
      }
      if (btnB) {
        btnB.innerText = 'Ranura B (Activa)';
        btnB.style.background = '#ef4444';
        btnB.style.borderColor = '#f87171';
        btnB.style.color = '#ffffff';
      }
      if (boxA) {
        boxA.style.border = '1px solid #475569';
        boxA.style.boxShadow = 'none';
      }
      if (boxB) {
        boxB.style.border = '2px solid #f87171';
        boxB.style.boxShadow = '0 0 14px rgba(248, 113, 113, 0.45)';
      }
    }
  },

  placeElementInSlot(symbol) {
    if (this.selectedSlot === 'A') {
      this.currentElementA = symbol;
      this.setActiveElementSlot('B');
    } else {
      this.currentElementB = symbol;
      this.setActiveElementSlot('A');
    }

    const selA = document.getElementById('selectElementA');
    const selB = document.getElementById('selectElementB');
    if (selA) selA.value = this.currentElementA;
    if (selB) selB.value = this.currentElementB;

    const presetSel = document.getElementById('selectPresetReaction');
    if (presetSel) presetSel.value = 'custom';
    this.currentReactionKey = 'custom';

    this.evaluateCurrentCustomCombination();
  },

  onSelectElementDropdown(slot, symbol) {
    if (slot === 'A') {
      this.currentElementA = symbol;
    } else {
      this.currentElementB = symbol;
    }
    const presetSel = document.getElementById('selectPresetReaction');
    if (presetSel) presetSel.value = 'custom';
    this.currentReactionKey = 'custom';

    this.evaluateCurrentCustomCombination();
  },

  evaluateCurrentCustomCombination() {
    if (typeof ReactionEngine === 'undefined') return;
    this.populateElementDropdowns();

    const result = ReactionEngine.combineElements(this.currentElementA, this.currentElementB);
    const elA = result.elementA;
    const elB = result.elementB;
    const comp = result.compound;

    // Actualizar Ranura A
    const r1Name = document.getElementById('rxReactant1Name');
    const r1Meta = document.getElementById('rxReactant1Meta');
    if (r1Name) r1Name.innerText = elA.symbol;
    if (r1Meta) r1Meta.innerText = `${elA.name} (EN: ${elA.en.toFixed(2)})`;

    // Actualizar Ranura B
    const r2Name = document.getElementById('rxReactant2Name');
    const r2Meta = document.getElementById('rxReactant2Meta');
    if (r2Name) r2Name.innerText = elB.symbol;
    if (r2Meta) r2Meta.innerText = `${elB.name} (EN: ${elB.en.toFixed(2)})`;

    // Actualizar Compuesto Predicho
    const prodName = document.getElementById('rxProductName');
    const prodMeta = document.getElementById('rxProductMeta');
    const geoBrief = document.getElementById('rxGeoBrief');
    if (prodName) prodName.innerText = comp.formula;
    if (prodMeta) prodMeta.innerText = `${comp.name} (${comp.mass} g/mol)`;
    if (geoBrief) geoBrief.innerText = comp.geo;

    // Badges de Enlace & Conservación de Masa
    const deltaEn = document.getElementById('rxDeltaEn');
    const bondBadge = document.getElementById('rxBondBadge');
    const massLaw = document.getElementById('rxMassConservation');
    if (deltaEn) deltaEn.innerText = `ΔEN = ${result.deltaEN.toFixed(2)} (Pauling)`;
    if (bondBadge) {
      bondBadge.innerText = result.bondType;
      if (result.category === 'ionic') {
        bondBadge.style.background = '#15803d';
      } else if (result.category === 'covalent-polar') {
        bondBadge.style.background = '#0369a1';
      } else {
        bondBadge.style.background = '#7c3aed';
      }
    }
    if (massLaw) {
      const sumReactants = (elA.mass + elB.mass).toFixed(2);
      massLaw.innerText = `Reactivos: ${sumReactants} g ➔ ${comp.formula}: Conserva masa (Lavoisier)`;
    }

    // Ficha 3D inferior
    const titleEl = document.getElementById('rx3dProductTitle');
    const geoEl = document.getElementById('rx3dGeometry');
    const hybEl = document.getElementById('rx3dHybridization');
    const dipEl = document.getElementById('rx3dDipole');
    const massEl = document.getElementById('rx3dMass');
    const expEl = document.getElementById('rx3dExplanation');

    if (titleEl) titleEl.innerText = `${comp.name} (${comp.formula})`;
    if (geoEl) geoEl.innerText = comp.geo;
    if (hybEl) hybEl.innerText = result.category === 'ionic' ? 'Atracción Coulombica Electroestática' : 'Compartición de Orbitales Moleculares';
    if (dipEl) dipEl.innerText = result.category === 'ionic' ? 'μ > 8 D (Iónico Permanente)' : (result.category === 'covalent-polar' ? 'Dipolo Permanente (Polar)' : 'μ = 0 D (Apolar Simétrico)');
    if (massEl) massEl.innerText = `${comp.mass} g/mol`;
    if (expEl) expEl.innerText = result.explanation;

    // Actualizar Fase 1
    const badge = document.getElementById('rxStageBadge');
    const notice = document.getElementById('rxStatusNotice');
    if (badge) {
      badge.innerText = '● Fase 1: Átomos Separados en el Espacio 3D';
      badge.style.background = '#0284c7';
    }
    if (notice) {
      notice.innerText = `💡 Átomos de ${elA.name} [A] y ${elB.name} [B] colocados en el espacio 3D. Pulse "⚡ ¡Hacer Reaccionar!" para combinarlos y ver la formación del enlace en 3D.`;
    }

    // Renderizar átomos separados en 3D
    this.renderSeparatedAtoms3D(elA, elB);
  },

  renderSeparatedAtoms3D(elA, elB) {
    if (!this.viewer3Dmol) this.init3DmolViewer();
    if (!this.viewer3Dmol) return;

    const symA = (elA && elA.symbol) || 'H';
    const symB = (elB && elB.symbol) || 'O';

    const sdf = `
  3Dmol    Separated
${symA}_and_${symB}

  2  0  0  0  0  0  0  0  0  0999 V2000
   -2.2000    0.0000    0.0000 ${symA.padEnd(3)} 0  0  0  0  0  0  0  0  0  0  0  0
    2.2000    0.0000    0.0000 ${symB.padEnd(3)} 0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`;

    this.viewer3Dmol.clear();
    this.viewer3Dmol.addModel(sdf, 'sdf');
    this.apply3dStyle();
    this.viewer3Dmol.zoomTo();
    if (this.is3dSpinning) {
      this.viewer3Dmol.spin('y', 0.8);
    }
    this.viewer3Dmol.render();
  },

  buildSynthesizedSdf(compound, elA, elB) {
    const symA = elA.symbol;
    const symB = elB.symbol;
    const pair = [symA, symB].sort().join('-');
    const deltaEN = Math.abs(elA.en - elB.en);

    function pad(num, size) {
      let s = String(num);
      while (s.length < size) s = ' ' + s;
      return s;
    }
    function padCoord(n) {
      let s = Number(n).toFixed(4);
      return pad(s, 10);
    }
    function atomLine(x, y, z, sym) {
      return padCoord(x) + padCoord(y) + padCoord(z) + ' ' + sym.padEnd(3) + ' 0  0  0  0  0  0  0  0  0  0  0  0';
    }
    function bondLine(a1, a2, order) {
      return pad(a1, 3) + pad(a2, 3) + pad(order, 3) + '  0     0  0';
    }

    // 1. Red Cúbica FCC (ej. NaCl, KCl, LiF cuando deltaEN >= 2.0 y 1:1)
    if (pair === 'Cl-Na' || pair === 'Cl-K' || (deltaEN >= 2.0 && elA.valence === 1 && elB.valence === 1)) {
      const sA = elA.en < elB.en ? symA : symB;
      const sB = elA.en < elB.en ? symB : symA;
      const d = 1.35;
      const atoms = [
        atomLine(-d, -d, -d, sA),
        atomLine( d, -d, -d, sB),
        atomLine( d,  d, -d, sA),
        atomLine(-d,  d, -d, sB),
        atomLine(-d, -d,  d, sB),
        atomLine( d, -d,  d, sA),
        atomLine( d,  d,  d, sB),
        atomLine(-d,  d,  d, sA)
      ];
      const bonds = [
        bondLine(1, 2, 1), bondLine(2, 3, 1), bondLine(3, 4, 1), bondLine(4, 1, 1),
        bondLine(5, 6, 1), bondLine(6, 7, 1), bondLine(7, 8, 1), bondLine(8, 5, 1),
        bondLine(1, 5, 1), bondLine(2, 6, 1), bondLine(3, 7, 1), bondLine(4, 8, 1)
      ];
      return '  3Dmol    FCC Lattice\n' + compound.formula + '\n\n' +
        pad(atoms.length, 3) + pad(bonds.length, 3) + '  0  0  0  0  0  0  0  0999 V2000\n' +
        atoms.join('\n') + '\n' + bonds.join('\n') + '\nM  END\n$$$$\n';
    }

    // 2. Bent A2B (ej. H2O, H2S)
    if (pair === 'H-O' || pair === 'H-S') {
      const central = symA === 'H' ? symB : symA;
      const ligand = symA === 'H' ? symA : symB;
      const atoms = [
        atomLine(0.0, 0.0, 0.1173, central),
        atomLine(0.0, 0.7570, -0.4692, ligand),
        atomLine(0.0, -0.7570, -0.4692, ligand)
      ];
      const bonds = [ bondLine(1, 2, 1), bondLine(1, 3, 1) ];
      return '  3Dmol    Bent\n' + compound.formula + '\n\n  3  2  0  0  0  0  0  0  0  0999 V2000\n' +
        atoms.join('\n') + '\n' + bonds.join('\n') + '\nM  END\n$$$$\n';
    }

    // 3. Linear AB2 (ej. CO2, SiO2)
    if (pair === 'C-O' || pair === 'O-Si') {
      const central = symA === 'O' ? symB : symA;
      const ligand = 'O';
      const atoms = [
        atomLine(0.0, 0.0, 0.0, central),
        atomLine(0.0, 1.16, 0.0, ligand),
        atomLine(0.0, -1.16, 0.0, ligand)
      ];
      const bonds = [ bondLine(1, 2, 2), bondLine(1, 3, 2) ];
      return '  3Dmol    Linear\n' + compound.formula + '\n\n  3  2  0  0  0  0  0  0  0  0999 V2000\n' +
        atoms.join('\n') + '\n' + bonds.join('\n') + '\nM  END\n$$$$\n';
    }

    // 4. Tetrahedral AB4 (ej. CH4, CCl4)
    if (pair === 'C-H' || pair === 'C-Cl') {
      const central = 'C';
      const ligand = symA === 'C' ? symB : symA;
      const r = 1.09;
      const atoms = [
        atomLine(0.0, 0.0, 0.0, central),
        atomLine( r * 0.577,  r * 0.577,  r * 0.577, ligand),
        atomLine(-r * 0.577, -r * 0.577,  r * 0.577, ligand),
        atomLine(-r * 0.577,  r * 0.577, -r * 0.577, ligand),
        atomLine( r * 0.577, -r * 0.577, -r * 0.577, ligand)
      ];
      const bonds = [ bondLine(1, 2, 1), bondLine(1, 3, 1), bondLine(1, 4, 1), bondLine(1, 5, 1) ];
      return '  3Dmol    Tetrahedral\n' + compound.formula + '\n\n  5  4  0  0  0  0  0  0  0  0999 V2000\n' +
        atoms.join('\n') + '\n' + bonds.join('\n') + '\nM  END\n$$$$\n';
    }

    // 5. Pyramidal AB3 (ej. NH3)
    if (pair === 'H-N') {
      const central = 'N';
      const ligand = 'H';
      const atoms = [
        atomLine(0.0, 0.0, 0.116, central),
        atomLine(0.0, 0.94, -0.27, ligand),
        atomLine(-0.81, -0.47, -0.27, ligand),
        atomLine(0.81, -0.47, -0.27, ligand)
      ];
      const bonds = [ bondLine(1, 2, 1), bondLine(1, 3, 1), bondLine(1, 4, 1) ];
      return '  3Dmol    Pyramidal\n' + compound.formula + '\n\n  4  3  0  0  0  0  0  0  0  0999 V2000\n' +
        atoms.join('\n') + '\n' + bonds.join('\n') + '\nM  END\n$$$$\n';
    }

    // 6. Diatómica (HF, HCl, HBr, HI, H2, O2, N2, Cl2, CaO, MgO, CuS, etc.)
    const bondOrder = (pair === 'O-O') ? 2 : ((pair === 'N-N') ? 3 : 1);
    const atoms = [
      atomLine(-0.95, 0.0, 0.0, symA),
      atomLine( 0.95, 0.0, 0.0, symB)
    ];
    const bonds = [ bondLine(1, 2, bondOrder) ];
    return '  3Dmol    Diatomic\n' + compound.formula + '\n\n  2  1  0  0  0  0  0  0  0  0999 V2000\n' +
      atoms.join('\n') + '\n' + bonds.join('\n') + '\nM  END\n$$$$\n';
  },

  onSelectReactionPreset(key) {
    if (key === 'custom') {
      this.currentReactionKey = 'custom';
      this.evaluateCurrentCustomCombination();
      return;
    }

    const rx = this.reaction3dCatalog[key];
    if (!rx) {
      this.currentReactionKey = 'custom';
      this.evaluateCurrentCustomCombination();
      return;
    }

    this.currentReactionKey = key;
    if (key === 'reaction-nacl') {
      this.currentElementA = 'Na';
      this.currentElementB = 'Cl';
    } else if (key === 'reaction-h2o') {
      this.currentElementA = 'H';
      this.currentElementB = 'O';
    } else if (key === 'reaction-co2') {
      this.currentElementA = 'C';
      this.currentElementB = 'O';
    } else if (key === 'reaction-nh3') {
      this.currentElementA = 'N';
      this.currentElementB = 'H';
    } else if (key === 'reaction-ch4-combustion') {
      this.currentElementA = 'C';
      this.currentElementB = 'H';
    }

    const selA = document.getElementById('selectElementA');
    const selB = document.getElementById('selectElementB');
    if (selA) selA.value = this.currentElementA;
    if (selB) selB.value = this.currentElementB;

    const r1Name = document.getElementById('rxReactant1Name');
    const r1Meta = document.getElementById('rxReactant1Meta');
    const r2Name = document.getElementById('rxReactant2Name');
    const r2Meta = document.getElementById('rxReactant2Meta');
    const prodName = document.getElementById('rxProductName');
    const prodMeta = document.getElementById('rxProductMeta');
    const deltaEn = document.getElementById('rxDeltaEn');
    const bondBadge = document.getElementById('rxBondBadge');
    const massLaw = document.getElementById('rxMassConservation');
    const notice = document.getElementById('rxStatusNotice');

    if (r1Name) r1Name.innerText = rx.r1;
    if (r1Meta) r1Meta.innerText = rx.r1Meta;
    if (r2Name) r2Name.innerText = rx.r2;
    if (r2Meta) r2Meta.innerText = rx.r2Meta;
    if (prodName) prodName.innerText = rx.prod;
    if (prodMeta) prodMeta.innerText = rx.prodMeta;
    if (deltaEn) deltaEn.innerText = rx.deltaEn;
    if (bondBadge) bondBadge.innerText = rx.bondType;
    if (massLaw) massLaw.innerText = rx.massConservation;
    if (notice) notice.innerText = '💡 Fase 1: Reactivos colocados en el espacio 3D. Pulse "¡Hacer Reaccionar!" para iniciar.';

    const titleEl = document.getElementById('rx3dProductTitle');
    const geoEl = document.getElementById('rx3dGeometry');
    const hybEl = document.getElementById('rx3dHybridization');
    const dipEl = document.getElementById('rx3dDipole');
    const massEl = document.getElementById('rx3dMass');
    const expEl = document.getElementById('rx3dExplanation');

    if (titleEl) titleEl.innerText = `${rx.title} (${rx.prod})`;
    if (geoEl) geoEl.innerText = rx.geometry;
    if (hybEl) hybEl.innerText = rx.hybridization;
    if (dipEl) dipEl.innerText = rx.dipole;
    if (massEl) massEl.innerText = rx.mass;
    if (expEl) expEl.innerText = rx.explanation;

    this.resetReactionState();
  },

  resetReactionState() {
    if (this.currentReactionKey === 'custom' || !this.reaction3dCatalog[this.currentReactionKey]) {
      this.evaluateCurrentCustomCombination();
      return;
    }

    const rx = this.reaction3dCatalog[this.currentReactionKey] || this.reaction3dCatalog['reaction-h2o'];
    const badge = document.getElementById('rxStageBadge');
    const notice = document.getElementById('rxStatusNotice');
    if (badge) {
      badge.innerText = '● Fase 1: Reactivos Separados';
      badge.style.background = '#0284c7';
    }
    if (notice) notice.innerText = '💡 Reactivos separados en el espacio 3D. Pulse "¡Hacer Reaccionar!" para activar el choque eficaz.';

    if (!this.viewer3Dmol) this.init3DmolViewer();
    if (this.viewer3Dmol) {
      this.viewer3Dmol.clear();
      this.viewer3Dmol.addModel(rx.reactantsSdf, 'sdf');
      this.apply3dStyle();
      this.viewer3Dmol.zoomTo();
      if (this.is3dSpinning) {
        this.viewer3Dmol.spin('y', 0.8);
      }
      this.viewer3Dmol.render();
    }
  },

  async triggerAtomicReaction3D() {
    const badge = document.getElementById('rxStageBadge');
    const notice = document.getElementById('rxStatusNotice');
    const overlay = document.getElementById('rxFlashOverlay');

    if (badge) {
      badge.innerText = '⚡ Fase 2: Choque Eficaz y Ruptura de Enlaces...';
      badge.style.background = '#eab308';
    }
    if (notice) notice.innerText = '⚡ ¡Energía de activación alcanzada! Choque cinético eficaz, ruptura de enlaces y reorganización electrónica...';

    if (overlay) overlay.style.opacity = '1';
    if (typeof playBeep === 'function') {
      playBeep(520, 0.12);
    }

    setTimeout(() => {
      if (overlay) overlay.style.opacity = '0';
    }, 400);

    setTimeout(async () => {
      if (!this.viewer3Dmol) this.init3DmolViewer();

      if (this.currentReactionKey === 'custom' || !this.reaction3dCatalog[this.currentReactionKey]) {
        const result = ReactionEngine.combineElements(this.currentElementA, this.currentElementB);
        const comp = result.compound;
        const elA = result.elementA;
        const elB = result.elementB;

        if (badge) {
          badge.innerText = `🌟 Fase 3: Enlace Formado con Éxito (${comp.formula})`;
          badge.style.background = '#16a34a';
        }
        if (notice) {
          notice.innerText = `✨ ¡Reacción completada con éxito! Formado: ${comp.name} (${comp.formula}). Observe la molécula 3D girando abajo.`;
        }

        if (this.viewer3Dmol) {
          this.viewer3Dmol.clear();
          let loaded = false;
          if (comp.pubchem) {
            try {
              const resp = await fetch(`/api/pubchem/sdf?name=${encodeURIComponent(comp.pubchem)}`);
              if (resp.ok) {
                const data = await resp.json();
                if (data && data.sdf) {
                  this.viewer3Dmol.addModel(data.sdf, 'sdf');
                  loaded = true;
                }
              }
            } catch (e) {
              console.warn('PubChem fetch fallback:', e);
            }
          }

          if (!loaded) {
            const synthSdf = this.buildSynthesizedSdf(comp, elA, elB);
            this.viewer3Dmol.addModel(synthSdf, 'sdf');
          }

          this.apply3dStyle();
          this.viewer3Dmol.zoomTo();
          if (this.is3dSpinning) {
            this.viewer3Dmol.spin('y', 0.8);
          }
          this.viewer3Dmol.render();
        }

        if (typeof ChemEngine !== 'undefined' && ChemEngine.logTelemetry) {
          ChemEngine.logTelemetry('atomic_reaction_3d', `${this.currentElementA}-${this.currentElementB}`, 1, {
            elementA: this.currentElementA,
            elementB: this.currentElementB,
            product: comp.formula,
            bondType: result.bondType,
            deltaEN: result.deltaEN
          });
        }
      } else {
        const rx = this.reaction3dCatalog[this.currentReactionKey];
        if (badge) {
          badge.innerText = '🌟 Fase 3: Producto 3D Formado con Éxito';
          badge.style.background = '#16a34a';
        }
        if (notice) notice.innerText = `✨ ¡Reacción completada con éxito! Formado: ${rx.prod}. Observe la geometría tridimensional 3D abajo.`;

        if (this.viewer3Dmol) {
          this.viewer3Dmol.clear();

          let loaded = false;
          try {
            const resp = await fetch(`/api/pubchem/sdf?name=${encodeURIComponent(rx.pubchemName)}`);
            if (resp.ok) {
              const data = await resp.json();
              if (data && data.sdf) {
                this.viewer3Dmol.addModel(data.sdf, 'sdf');
                loaded = true;
              }
            }
          } catch (e) {
            console.warn('PubChem fetch fallback:', e);
          }

          if (!loaded) {
            this.viewer3Dmol.addModel(rx.productSdf, 'sdf');
          }

          this.apply3dStyle();
          this.viewer3Dmol.zoomTo();
          if (this.is3dSpinning) {
            this.viewer3Dmol.spin('y', 0.8);
          }
          this.viewer3Dmol.render();
        }

        if (typeof ChemEngine !== 'undefined' && ChemEngine.logTelemetry) {
          ChemEngine.logTelemetry('atomic_reaction_3d', this.currentReactionKey, 1, {
            equation: rx.equation,
            product: rx.prod
          });
        }
      }
    }, 600);
  },

  toggle3dSpin() {
    this.is3dSpinning = !this.is3dSpinning;
    const btn = document.getElementById('btnToggle3dSpin');
    if (btn) btn.innerText = this.is3dSpinning ? '🔄 Rotación: ON' : '⏸️ Rotación: OFF';
    if (this.viewer3Dmol) {
      if (this.is3dSpinning) {
        this.viewer3Dmol.spin('y', 0.8);
      } else {
        this.viewer3Dmol.spin(false);
      }
      this.viewer3Dmol.render();
    }
  },

  set3dRepresentation(style) {
    this.current3dStyle = style;
    this.apply3dStyle();
  },

  apply3dStyle() {
    if (!this.viewer3Dmol) return;
    if (this.current3dStyle === 'stick') {
      this.viewer3Dmol.setStyle({}, { stick: { radius: 0.25 } });
    } else if (this.current3dStyle === 'sphere') {
      this.viewer3Dmol.setStyle({}, { sphere: { scale: 0.85 } });
    } else {
      this.viewer3Dmol.setStyle({}, { stick: { radius: 0.16 }, sphere: { scale: 0.32 } });
    }
    this.viewer3Dmol.render();
  },

  async searchPubChemMolecule() {
    const input = document.getElementById('inputPubChemSearch');
    const query = input ? input.value.trim() : '';
    if (!query) return;
    await this.fetchPubChemDirect(query, query.toUpperCase());
  },

  async fetchPubChemDirect(moleculeName, displayName) {
    if (!this.viewer3Dmol) {
      this.init3DmolViewer();
    }

    const titleEl = document.getElementById('rx3dProductTitle');
    const noticeEl = document.getElementById('rxStatusNotice');
    if (titleEl) titleEl.innerText = displayName || moleculeName.toUpperCase();
    if (noticeEl) noticeEl.innerText = `🔍 Molécula PubChem cargada: ${displayName || moleculeName}`;

    try {
      const resp = await fetch(`/api/pubchem/sdf?name=${encodeURIComponent(moleculeName)}`);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.sdf && this.viewer3Dmol) {
          this.viewer3Dmol.clear();
          this.viewer3Dmol.addModel(data.sdf, 'sdf');
          this.apply3dStyle();
          this.viewer3Dmol.zoomTo();
          if (this.is3dSpinning) {
            this.viewer3Dmol.spin('y', 0.8);
          }
          this.viewer3Dmol.render();
          return;
        }
      }
    } catch (e) {
      console.warn('PubChem fetch error, using fallback:', e);
    }

    this.loadBuiltinSdf(moleculeName);
  },

  loadBuiltinSdf(name) {
    if (!this.viewer3Dmol) return;
    const waterSdf = `
  3Dmol    01102616002D 1   1.00000     0.00000     0
H2O
  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.7570   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0     0  0
  1  3  1  0     0  0
M  END
$$$$`;
    this.viewer3Dmol.clear();
    this.viewer3Dmol.addModel(waterSdf, 'sdf');
    this.apply3dStyle();
    this.viewer3Dmol.zoomTo();
    if (this.is3dSpinning) {
      this.viewer3Dmol.spin('y', 0.8);
    }
    this.viewer3Dmol.render();
  },
});
