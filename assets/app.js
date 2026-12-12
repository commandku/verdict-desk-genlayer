const contracts = {
  claim: {
    label: "Claim",
    method: "submit_claim",
    contract: "0x6c25Bf268392E7fC959534c32E0431F6C2C80992",
    argName: "claim",
    urlName: "source_url",
    example: "This page collects short, complete contracts for patterns that come up in almost every GenLayer project."
  },
  milestone: {
    label: "Milestone",
    method: "submit_milestone",
    contract: "0x2411dC37eeD3fA6a8F9c6cC3D5d5f4B1c2E38A4f",
    argName: "milestone",
    urlName: "evidence_url",
    example: "Publish short complete contract snippets for common GenLayer patterns."
  }
};

const receipts = [
  {
    contract: "Claim Receipt Registry",
    verdict: "NOT_ENOUGH_EVIDENCE",
    statement: "GenLayer Intelligent Contracts are written in Python.",
    source: "https://docs.genlayer.com/FAQ",
    evidence: "The fetched FAQ page was mostly metadata and navigation, so validators refused to invent support.",
    tx: "0x77d6adfcb4511d189e00fbb2124e25ebe83a5374703f563630c5cc54ac14dcfa"
  },
  {
    contract: "Claim Receipt Registry",
    verdict: "SUPPORTED",
    statement: "This page collects short, complete contracts for patterns that come up in almost every GenLayer project.",
    source: "https://docs.genlayer.com/developers/intelligent-contracts/examples/snippets.md",
    evidence: "The opening sentence of the source page matches the claim and the page includes full contract snippets.",
    tx: "0x9eb042de6d1a761be05917de8580725c7e762faa129ecaffb6199998b7665dc6"
  },
  {
    contract: "Milestone Verdict Registry",
    verdict: "DELIVERED",
    statement: "Publish short complete contract snippets for common GenLayer patterns.",
    source: "https://docs.genlayer.com/developers/intelligent-contracts/examples/snippets.md",
    evidence: "The page publishes short complete snippets including Factory Pattern, Web to LLM, and Read or Write to Another Contract.",
    tx: "0x21e358b14140533cd6977e7e8e8f829e77d6f9813c0558de62b77926a67a9736"
  }
];

const typeSelect = document.querySelector("#check-type");
const statementLabel = document.querySelector("#statement-label");
const statement = document.querySelector("#statement");
const evidenceUrl = document.querySelector("#evidence-url");
const payload = document.querySelector("#payload");
const note = document.querySelector("#form-note");

function buildPayload() {
  const selected = contracts[typeSelect.value];
  const url = evidenceUrl.value.trim();
  const text = statement.value.trim();
  if (!text || text.length > 500) {
    note.textContent = "Statement must be 1 to 500 characters.";
    return;
  }
  if (!url.startsWith("https://") || url.length > 500) {
    note.textContent = "Evidence URL must be a public HTTPS URL up to 500 characters.";
    return;
  }
  note.textContent = "Review the payload, open Studio Next, paste the arguments into the write method, and approve with your own wallet.";
  payload.textContent = JSON.stringify({
    network: "GenLayer Studio Next",
    chain_id: 61997,
    contract: selected.contract,
    method: selected.method,
    arguments: {
      [selected.argName]: text,
      [selected.urlName]: url
    }
  }, null, 2);
}

typeSelect.addEventListener("change", () => {
  const selected = contracts[typeSelect.value];
  statementLabel.textContent = selected.label;
  statement.value = selected.example;
  buildPayload();
});

document.querySelector("#prep-form").addEventListener("submit", (event) => {
  event.preventDefault();
  buildPayload();
});

document.querySelector("#copy-payload").addEventListener("click", async () => {
  await navigator.clipboard.writeText(payload.textContent);
  note.textContent = "Payload copied. Open Studio Next and paste the arguments into the write method.";
});

let activeFilter = "ALL";
const list = document.querySelector("#receipt-list");
const search = document.querySelector("#receipt-search");

function renderReceipts() {
  const query = search.value.trim().toLowerCase();
  const visible = receipts.filter((receipt) => {
    const matchesFilter = activeFilter === "ALL" || receipt.verdict === activeFilter;
    const haystack = [receipt.contract, receipt.verdict, receipt.statement, receipt.source, receipt.evidence].join(" ").toLowerCase();
    return matchesFilter && haystack.includes(query);
  });
  list.innerHTML = visible.map((receipt) => `
    <article class="receipt">
      <header>
        <strong>${receipt.contract}</strong>
        <span class="verdict ${receipt.verdict === "NOT_ENOUGH_EVIDENCE" ? "weak" : ""}">${receipt.verdict}</span>
      </header>
      <p><strong>Statement:</strong> ${receipt.statement}</p>
      <p><strong>Evidence:</strong> ${receipt.evidence}</p>
      <p><strong>Source:</strong> <a href="${receipt.source}">${receipt.source}</a></p>
      <p><strong>Finalized tx:</strong> <code>${receipt.tx}</code></p>
    </article>
  `).join("") || "<p>No receipts match that filter yet.</p>";
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    renderReceipts();
  });
});

search.addEventListener("input", renderReceipts);
buildPayload();
renderReceipts();
