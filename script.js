const cardsData = [
  {
    produto: "Macarrão Penne 500g",
    validade: "09/10/2025",
    lote: "20250920",
    unidades: 430,
    ong: "ONG 01",
    cnpj: "00.000.000/0001-01",
    telefone: "(00) 00000-0001",
    quantidade: 430,
    doc: "assinado",
    dataColeta: "16/09/2025",
    status: "coletado",
    imagem: "img/macarrao.png"
  },
  {
    produto: "Café Pilão 500g",
    validade: "09/10/2025",
    lote: "20250910",
    unidades: 500,
    ong: "ONG 02",
    cnpj: "00.000.000/0001-02",
    telefone: "(00) 00000-0000",
    quantidade: 500,
    doc: "adicionar arquivo",
    dataColeta: "-",
    status: "nao-coletado",
    imagem: "img/cafe.png"   
  },
  {
    produto: "Leite Integral 1L",
    validade: "22/10/2025",
    lote: "20250922",
    unidades: 170,
    ong: "ONG 03",
    cnpj: "00.000.000/0001-03",
    telefone: "(00) 00000-0000",
    quantidade: 170,
    doc: "adicionar arquivo",
    dataColeta: "10/10/2025",
    status: "pendente",
    imagem: "img/leite.png"
  }
];

const container = document.getElementById("cardsContainer");

function getStatusIcon(status) {
  switch (status) {
    case "coletado":
      return `
        <svg viewBox="0 0 24 24" width="12" height="12">
          <circle cx="12" cy="12" r="10" fill="#0ddf57ff" />
        </svg>
      `;
    case "pendente":
      return `
        <svg viewBox="0 0 24 24" width="12" height="12">
          <circle cx="12" cy="12" r="10" fill="#f47c20" />
        </svg>
      `;
    default: 
      return `
        <svg viewBox="0 0 24 24" width="12" height="12">
          <circle cx="12" cy="12" r="10" fill="#fd0000ff" />
        </svg>
      `;
  }
}

function renderCards() {
  container.innerHTML = "";

  cardsData.forEach(card => {
    const cardEl = document.createElement("div");
    cardEl.classList.add("card");

    cardEl.innerHTML = `
      <img src="${card.imagem}" alt="${card.produto}" class="produto-img">
      <h2>${card.produto}</h2>
      <p>Data de Validade: ${card.validade}</p>
      <p>Lote: ${card.lote}</p>
      <p>${card.unidades} unidades</p>

      <div class="divider"></div>

      <h3>Dados da Coleta</h3>
      <p><strong>Nome da ONG/pessoa:</strong> ${card.ong}</p>
      <p><strong>CNPJ/CPF:</strong> ${card.cnpj}</p>
      <p><strong>Tel/Cel:</strong> ${card.telefone}</p>
      <p><strong>Quantidade solicitada:</strong> ${card.quantidade} unidades</p>
      <p><strong>Doc. de coleta assinado:</strong> ${card.doc}</p>
      <p><strong>Data de coleta:</strong> ${card.dataColeta || "-"}</p>

      <div class="status ${card.status}">
        ${getStatusIcon(card.status)}
        <span>${
          card.status === "coletado"
            ? "Coletado"
            : card.status === "pendente"
            ? "Pendente"
            : "Não coletado"
        }</span>
      </div>
    `;

    container.appendChild(cardEl);
  });
}

renderCards();

