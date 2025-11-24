const produtos = {
  "GSA-M01": {
    titulo: "Filtro de ar esportivo K&N",
    imagem: "../img/filtro-kn.jpg",
    compatibilidade: "Carros 1.4–2.0L",
    dimensoes: "15×10×8cm | 250g",
    encaixe: "DIN/adaptadores",
    envio: "Unitário",
    preco: 380.0,
  },
  "GSA-M02": {
    titulo: "Velas Iridium NGK (jogo)",
    imagem: "../img/velas-ngk.jpg",
    compatibilidade: "1.0–2.5L",
    dimensoes: "Rosca 14mm",
    encaixe: "Padrão",
    envio: "Jogo 4",
    preco: 195.0,
  },
  "GSA-M03": {
    titulo: "Escapamento Inox GSA Flow",
    imagem: "../img/escapamento-gsa.jpg",
    compatibilidade: "1.6–2.0 (verificar)",
    dimensoes: "Ø85mm | 150cm",
    encaixe: "Flange 4 furos",
    envio: "Embalagem reforçada",
    preco: 1050.0,
  },
  "GSA-M04": {
    titulo: "Chip ECU PowerBoost",
    imagem: "../img/chip-ecu.jpg",
    compatibilidade: "ECU (1998+)",
    dimensoes: "8×5×2cm",
    encaixe: "OBD2/soldagem",
    envio: "Manual incluso",
    preco: 750.0,
  },
  "GSA-M05": {
    titulo: "Kit Turbo GT2860",
    imagem: "../img/kit-turbo.jpg",
    compatibilidade: "1.6–2.0 aspirado (verificar)",
    dimensoes: "Carcaça 85mm",
    encaixe: "Flange T3",
    envio: "Prazo 5 dias",
    preco: 5800.0,
  },
  "GSA-M06": {
    titulo: "Radiador Alumínio Racing",
    imagem: "../img/radiador-racing.jpg",
    compatibilidade: "cars/street",
    dimensoes: "65×50×3cm",
    encaixe: "Mangueiras padrão",
    envio: "Pronto",
    preco: 680.0,
  },
  "GSA-S01": {
    titulo: "Molas esportivas Eibach",
    imagem: "../img/molas-eibach.jpg",
    compatibilidade: "Diversos",
    dimensoes: "Redução 3–5cm",
    encaixe: "Rosca métrica",
    envio: "Kit",
    preco: 920.0,
  },
  "GSA-S02": {
    titulo: "Coilover ajustável GSA",
    imagem: "../img/coilover.webp",
    compatibilidade: "Street/track",
    dimensoes: "Altura 80–120mm",
    encaixe: "Rosca ajustável",
    envio: "Par",
    preco: 3200.0,
  },
  "GSA-S03": {
    titulo: "Buchas PU Powerflex GSA",
    imagem: "../img/buchas-powerflex.jpg",
    compatibilidade: "Bandejas",
    dimensoes: "40×25mm",
    encaixe: "Parafuso padrão",
    envio: "Unidade",
    preco: 420.0,
  },
  "GSA-F01": {
    titulo: "Discos ventilados Brembo",
    imagem: "../img/discos-brembo.jpg",
    compatibilidade: "Dianteiro/traseiro (verificar)",
    dimensoes: "Ø280–330mm",
    encaixe: "5/6 furos",
    envio: "Par",
    preco: 1100.0,
  },
  "GSA-L11": {
    titulo: "Amortecedor Bilstein B4",
    imagem: "../img/amortecedor-bilstein.webp",
    compatibilidade: "1.0–2.0L",
    dimensoes: "55×8cm | 1.2kg",
    encaixe: "Padrão suspensão",
    envio: "Unitário",
    preco: 580.0,
  },
  "GSA-L12": {
    titulo: "Pneu Esportivo Michelin",
    imagem: "../img/pneu-michelin.webp",
    compatibilidade: "Aro 17/18",
    dimensoes: "225/45R17",
    encaixe: "Pneu completo",
    envio: "Unitário",
    preco: 450.0,
  },
  "GSA-L13": {
    titulo: "Correia Dentada Conti",
    imagem: "../img/correia-conti.webp",
    compatibilidade: "1.6/1.8",
    dimensoes: "Variável",
    encaixe: "Polias sincronizadas",
    envio: "Embalagem",
    preco: 280.0,
  },
  "GSA-L14": {
    titulo: "Bateria Heliar 60Ah",
    imagem: "../img/bateria-heliar.webp",
    compatibilidade: "Carros nacionais/importados",
    dimensoes: "23×12×22cm | 18kg",
    encaixe: "Terminais padrão",
    envio: "12 meses garantia",
    preco: 390.0,
  },
  "GSA-L15": {
    titulo: "Óleo Motor Castrol Synthetic 5L",
    imagem: "../img/oleo-castrol.webp",
    compatibilidade: "Gasolina/diesel 1.4–2.5L",
    dimensoes: "5L",
    encaixe: "Lubrificante",
    envio: "Embalagem",
    preco: 220.0,
  },

  "GSA-A01": {
    titulo: "Correia de Transmissão Agrícola",
    imagem: "../img/correia-agricola.webp",
    compatibilidade: "Colheitadeiras/Tratores 75–150HP",
    dimensoes: "Largura 150mm | 8000mm",
    encaixe: "Polia V",
    envio: "Rolo",
    preco: 750.0,
  },
  "GSA-A02": {
    titulo: "Filtro Hidráulico Industrial",
    imagem: "../img/filtro-hidraulico.webp",
    compatibilidade: "Sistemas hidráulicos agrícolas",
    dimensoes: "Ø120×200mm",
    encaixe: "Flange",
    envio: "Unitário",
    preco: 520.0,
  },
  "GSA-A03": {
    titulo: "Rolamento de Roda Agrícola",
    imagem: "../img/rolamento-agricola.webp",
    compatibilidade: "Rodas traseiras tratores",
    dimensoes: "Ø75×140mm",
    encaixe: 'Rosca 1½"',
    envio: "Unitário",
    preco: 380.0,
  },
  "GSA-A04": {
    titulo: "Corrente de Acionamento Pesada",
    imagem: "../img/corrente-pesada.webp",
    compatibilidade: "Máquinas de grande potência",
    dimensoes: "Passo 100mm",
    encaixe: "Passador",
    envio: "Metro",
    preco: 950.0,
  },
  "GSA-A05": {
    titulo: "Correia Serpentina Agropecuária",
    imagem: "../img/correia-serpentina.webp",
    compatibilidade: "Bombas/Alternadores",
    dimensoes: "Seção PK",
    encaixe: "Polias múltiplas",
    envio: "Sob medida",
    preco: 450.0,
  },

  "GSA-P01": {
    titulo: "Filtro de Ar Pesado Cummins",
    imagem: "../img/filtro-ar-cummins.webp",
    compatibilidade: "Cummins B5.9",
    dimensoes: "Ø220×350mm",
    encaixe: 'Rosca 2½"',
    envio: "Unitário",
    preco: 1080.0,
  },
  "GSA-P02": {
    titulo: "Óleo Pesado Shell Rimula R6 20L",
    imagem: "../img/oleo-shell-rimula.webp",
    compatibilidade: "Motores diesel pesados",
    dimensoes: "20L",
    encaixe: "Embalagem metal",
    envio: "Unitário",
    preco: 720.0,
  },
  "GSA-P03": {
    titulo: "Kit Disco + Pastilha de Freio (Dianteiro/Traseiro)",
    imagem: "/../img/kit freio e disco pesado GSA-P03.webp",
    compatibilidade: "C4 Pallas / C4 / 307 (verificar)",
    dimensoes: "Discos Ø280/Ø260mm • Pastilhas ≈140×60mm",
    encaixe: "Fixação por pernos padrão",
    envio: "Kit 2 discos + 4 pastilhas • 3–5 dias",
    preco: 289.9,
  },
  "GSA-P04": {
    titulo: "Correia Trapezoidal XL Pesada",
    imagem: "../img/correia-trapezoidal.webp",
    compatibilidade: "Alternadores/bombas caminhão",
    dimensoes: "XL 1500–2500mm",
    encaixe: "Polias trapezoidais",
    envio: "Sob encomenda",
    preco: 780.0,
  },
  "GSA-P05": {
    titulo: "Mancal Frontal Scania",
    imagem: "../img/mancal-scania.webp",
    compatibilidade: "Scania R440",
    dimensoes: "Ø110×280mm",
    encaixe: "Cônico com anel trava",
    envio: "Unitário",
    preco: 1850.0,
  },
  "GSA-P06": {
    titulo: "Disco de Embreagem Pesado",
    imagem: "../img/disco-embreagem-pesado.webp",
    compatibilidade: "Caminhões (embreagem dura)",
    dimensoes: "Ø330×18mm",
    encaixe: "Eixo estriado",
    envio: "Unitário",
    preco: 1650.0,
  },
  "GSA-P07": {
    titulo: "Bateria Pesada Moura 150Ah",
    imagem: "../img/bateria-moura.webp",
    compatibilidade: "Caminhões 24V",
    dimensoes: "51×20×28cm | 55kg",
    encaixe: "Terminais rosca",
    envio: "Garantia 24 meses",
    preco: 1050.0,
  },
  "GSA-P08": {
    titulo: "Cilindro Hidráulico 5T",
    imagem: "../img/cilindro-hidraulico.webp",
    compatibilidade: "Sistemas hidráulicos caminhão",
    dimensoes: "Ø100×600mm curso",
    encaixe: 'Rosca NPTF 1"',
    envio: "Unitário",
    preco: 2450.0,
  },
  "GSA-P09": {
    titulo: "Correia de Transmissão Dentada",
    imagem: "../img/correia-dentada-pesada.webp",
    compatibilidade: "Transmissões pesadas",
    dimensoes: "Passo 20mm | Largura 200mm",
    encaixe: "Polias síncronas",
    envio: "Corte conforme",
    preco: 1280.0,
  },
  "GSA-P10": {
    titulo: 'Roda Direcional Pesada 17.5"',
    imagem: "../img/roda-direcional.webp",
    compatibilidade: "Caminhões longo curso",
    dimensoes: 'Aro 17.5" | Jogo',
    encaixe: "10 pernos",
    envio: "Prazo 5–7 dias",
    preco: 2900.0,
  },
};

// area logica do modal !sinistro entender isso!
const modal = document.getElementById("modal-produto");
const closeBtn = modal.querySelector(".modal-close");
const overlay = modal.querySelector("[data-close]");

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".info-btn");
  if (!btn) return;

  const code = btn.dataset.code;
  const p = produtos[code];

  if (!p) return;

  document.getElementById("titulo-modal").textContent = p.titulo;
  document.getElementById("codigo-modal").textContent = code;
  document.getElementById("imagem-modal").src = p.imagem;
  document.getElementById("compatibilidade-modal").textContent =
    p.compatibilidade;
  document.getElementById("dimensoes-modal").textContent = p.dimensoes;
  document.getElementById("encaixe-modal").textContent = p.encaixe;
  document.getElementById("envio-modal").textContent = p.envio;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});

[closeBtn, overlay].forEach((el) => {
  el.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
});
