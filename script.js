const MOCK_EXPENSES = [
  {
    tanggal: "2026-04-03",
    nominal: 35000,
    kategori: "Makan",
    deskripsi: "Makan siang",
    toko: "Warteg Bahari",
    sumber: "teks",
    message: "makan siang 35rb di warteg bahari",
    result: "pending"
  },
  {
    tanggal: "2026-04-03",
    nominal: 182500,
    kategori: "Belanja",
    deskripsi: "Groceries bulanan",
    toko: "Superindo",
    sumber: "struk",
    message: "photo: receipt_superindo.jpg",
    result: "pending"
  },
  {
    tanggal: "2026-04-04",
    nominal: 450000,
    kategori: "Tagihan",
    deskripsi: "Internet rumah",
    toko: "ISP Portal",
    sumber: "struk",
    message: "photo: internet_bill.jpg",
    result: "pending"
  },
  {
    tanggal: "2026-04-04",
    nominal: 78000,
    kategori: "Transportasi",
    deskripsi: "Grab ke kantor",
    toko: "Grab",
    sumber: "teks",
    message: "grab kantor 78k",
    result: "pending"
  },
  {
    tanggal: "2026-04-05",
    nominal: 125000,
    kategori: "Kesehatan",
    deskripsi: "Obat flu",
    toko: "Apotek K24",
    sumber: "struk",
    message: "photo: apotek_k24.jpg",
    result: "pending"
  },
  {
    tanggal: "2026-04-05",
    nominal: 0,
    kategori: "Lainnya",
    deskripsi: "Blocked: unknown chat ID",
    toko: "",
    sumber: "teks",
    message: "user luar: bensin 100rb",
    result: "pending",
    blocked: true
  }
];

let isRunning = false;
let counts = { parsed: 0, drive: 0, blocked: 0 };

function rupiah(value) {
  return `Rp ${Number(value).toLocaleString("id-ID")}`;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function animateValue(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + range * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function addConsoleLine(text, type = "info") {
  const output = document.getElementById("consoleOutput");
  const line = document.createElement("div");
  line.className = `console-line console-line--${type}`;
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function clearConsole() {
  document.getElementById("consoleOutput").innerHTML = "";
}

function updateStats() {
  document.getElementById("parsedCount").textContent = counts.parsed;
  document.getElementById("driveCount").textContent = counts.drive;
  document.getElementById("blockedCount").textContent = counts.blocked;
  document.getElementById("cardParsed").classList.add("active");
  if (counts.drive > 0) document.getElementById("cardDrive").classList.add("active");
  if (counts.blocked > 0) document.getElementById("cardFailed").classList.add("active");
}

function updateReply(expense) {
  document.getElementById("userMessage").textContent = expense.message;
  const suffix = expense.toko ? ` · ${expense.toko}` : "";
  document.getElementById("botReply").textContent = expense.blocked
    ? "Pesan ditolak: chat ID tidak ada di whitelist."
    : `Pengeluaran dicatat: ${expense.kategori} · ${rupiah(expense.nominal)} · ${expense.deskripsi}${suffix}`;
}

function updateExpenseResult(index, result) {
  MOCK_EXPENSES[index].result = result;
  renderExpenseTable();
}

async function runExpenseDemo() {
  if (isRunning) return;
  isRunning = true;

  const btn = document.getElementById("btnRun");
  btn.disabled = true;
  btn.innerHTML = '<span class="btn__icon">⏳</span> Processing...';

  counts = { parsed: 0, drive: 0, blocked: 0 };
  MOCK_EXPENSES.forEach(item => { item.result = "pending"; });
  renderExpenseTable();
  clearConsole();

  document.getElementById("inputCount").textContent = "0";
  document.getElementById("parsedCount").textContent = "0";
  document.getElementById("driveCount").textContent = "0";
  document.getElementById("blockedCount").textContent = "0";
  document.querySelectorAll(".stat-card").forEach(card => card.classList.remove("active"));
  document.getElementById("consoleBadge").textContent = "Running...";
  document.getElementById("consoleBadge").style.color = "var(--green)";

  animateValue(document.getElementById("inputCount"), 0, MOCK_EXPENSES.length, 600);
  document.getElementById("cardTotal").classList.add("active");

  addConsoleLine("==================================================", "header");
  addConsoleLine("Telegram Expense Tracker v3", "header");
  addConsoleLine("==================================================", "header");
  addConsoleLine("Webhook: POST /tg-expense", "info");
  addConsoleLine("Model:   Gemini 1.5 Flash", "info");
  addConsoleLine("Output:  Google Sheets + Telegram reply", "info");
  addConsoleLine("==================================================", "header");
  addConsoleLine("", "info");

  await sleep(700);

  for (let i = 0; i < MOCK_EXPENSES.length; i++) {
    const expense = MOCK_EXPENSES[i];
    updateReply(expense);
    await sleep(450);

    if (expense.blocked) {
      counts.blocked++;
      addConsoleLine(`[block] message rejected: chat ID not whitelisted`, "error");
      updateExpenseResult(i, "blocked");
      updateStats();
      continue;
    }

    addConsoleLine(`[in] ${expense.sumber === "struk" ? "photo" : "text"} from Telegram: ${expense.message}`, "info");
    await sleep(350);
    addConsoleLine(`[ai] parsed ${expense.kategori} ${rupiah(expense.nominal)} (${expense.toko || "no store"})`, "success");

    counts.parsed++;
    let result = "parsed";

    if (expense.sumber === "struk" && /^(Tagihan|Kesehatan)$/.test(expense.kategori)) {
      await sleep(250);
      counts.drive++;
      result = "drive";
      addConsoleLine(`[drive] receipt archived for ${expense.kategori}`, "warning");
    }

    await sleep(250);
    addConsoleLine(`[sheet] row appended for ${expense.tanggal}`, "success");
    addConsoleLine(`[reply] Telegram confirmation sent`, "result");
    updateExpenseResult(i, result);
    updateStats();
  }

  await sleep(400);
  addConsoleLine("", "info");
  addConsoleLine("==================================================", "header");
  addConsoleLine("RESULTS", "header");
  addConsoleLine("==================================================", "header");
  addConsoleLine(`  Parsed rows:     ${counts.parsed}`, "result");
  addConsoleLine(`  Drive uploads:   ${counts.drive}`, "result");
  addConsoleLine(`  Blocked inputs:  ${counts.blocked}`, "result");
  addConsoleLine("==================================================", "header");

  document.getElementById("consoleBadge").textContent = "Complete";
  btn.disabled = false;
  btn.innerHTML = '<span class="btn__icon">▶</span> Run Workflow';
  isRunning = false;
}

function resetDemo() {
  if (isRunning) return;
  counts = { parsed: 0, drive: 0, blocked: 0 };
  MOCK_EXPENSES.forEach(item => { item.result = "pending"; });
  document.getElementById("inputCount").textContent = "0";
  document.getElementById("parsedCount").textContent = "0";
  document.getElementById("driveCount").textContent = "0";
  document.getElementById("blockedCount").textContent = "0";
  document.querySelectorAll(".stat-card").forEach(card => card.classList.remove("active"));
  clearConsole();
  addConsoleLine("Waiting for workflow simulation...", "info");
  document.getElementById("consoleBadge").textContent = "Idle";
  document.getElementById("consoleBadge").style.color = "";
  updateReply(MOCK_EXPENSES[0]);
  renderExpenseTable();
}

function renderExpenseTable() {
  const tbody = document.getElementById("expenseTableBody");
  const label = {
    pending: "Pending",
    parsed: "Parsed",
    drive: "Drive",
    blocked: "Blocked"
  };

  tbody.innerHTML = MOCK_EXPENSES.map((item, index) => `
    <tr data-expense-index="${index}">
      <td>${item.tanggal}</td>
      <td><strong>${item.nominal ? rupiah(item.nominal) : "-"}</strong></td>
      <td>${item.kategori}</td>
      <td>${item.deskripsi}</td>
      <td>${item.sumber}</td>
      <td><span class="result-badge result-badge--${item.result}">${label[item.result]}</span></td>
    </tr>
  `).join("");

  document.getElementById("tableBadge").textContent = `${MOCK_EXPENSES.length} rows`;
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;
  const saved = localStorage.getItem("theme");

  if (saved === "dark") {
    html.setAttribute("data-theme", saved);
  } else {
    html.removeAttribute("data-theme");
  }

  themeToggle.addEventListener("click", () => {
    const isDark = html.getAttribute("data-theme") === "dark";
    if (isDark) {
      html.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      html.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  renderExpenseTable();
  updateReply(MOCK_EXPENSES[0]);
});
