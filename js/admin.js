import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cfg = window.MEIKTILA_SUPABASE_CONFIG || {};
const SUPABASE_URL = cfg.url || "https://kxiegdokwojpjibxbpdh.supabase.co";
const SUPABASE_ANON_KEY = cfg.anonKey || "sb_publishable_qeZc9BkhVVNp_FH-pdSU7Q_T0pJM7Bw";

if (!cfg.url || !cfg.anonKey) {
  console.warn("MEIKTILA_SUPABASE_CONFIG not found on window; using fallback values.");
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const TABLE_CONFIG = {
  attractions: {
    label: "Attractions",
    table: "attractions",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "category", label: "Category", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "description", label: "Description", type: "textarea" }
    ]
  },
  hotels: {
    label: "Hotels",
    table: "hotels",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "price_range", label: "Price Range", type: "text" },
      { key: "address", label: "Address", type: "text" },
      { key: "phone", label: "Phone", type: "text" }
    ]
  },
  restaurants: {
    label: "Restaurants",
    table: "restaurants",
    columns: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "cuisine", label: "Cuisine", type: "text" },
      { key: "address", label: "Address", type: "text" },
      { key: "opening_hours", label: "Opening Hours", type: "text" }
    ]
  },
  users: {
    label: "Users (admin_users)",
    table: "admin_users",
    columns: [
      { key: "user_id", label: "Auth User UUID", type: "text", required: true },
      { key: "role", label: "Role", type: "text", required: true }
    ]
  },
  contact_messages: {
    label: "Contact Messages",
    table: "contact_messages",
    columns: [
      { key: "sender_name", label: "Sender Name", type: "text", required: true },
      { key: "sender_email", label: "Email", type: "text", required: true },
      { key: "subject", label: "Subject", type: "text", required: true },
      { key: "message", label: "Message", type: "textarea", required: true }
    ]
  },
  reviews: {
    label: "Reviews",
    table: "reviews",
    columns: [
      { key: "place_name", label: "Place Name", type: "text" },
      { key: "rating", label: "Rating (1-5)", type: "number" },
      { key: "comment", label: "Comment", type: "textarea" }
    ]
  }
};

let currentTab = "attractions";
let rows = [];
let editingId = null;

const el = (id) => document.getElementById(id);

function setStatus(msg, isError = false) {
  const s = el("statusMsg");
  s.textContent = msg;
  s.style.color = isError ? "#dc2626" : "#0f766e";
}

async function checkAuth() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    window.location.href = "login.html";
    return false;
  }
  el("adminUserLabel").textContent = `Signed in: ${session.user.email || session.user.id}`;
  return true;
}

async function loadStats() {
  const keys = Object.keys(TABLE_CONFIG);
  const results = await Promise.all(
    keys.map(async (k) => {
      const { count, error } = await supabase
        .from(TABLE_CONFIG[k].table)
        .select("*", { count: "exact", head: true });
      return { key: k, label: TABLE_CONFIG[k].label, count: error ? "-" : (count ?? 0) };
    })
  );

  el("statsCards").innerHTML = results
    .map((r) => `<div class="card"><div class="label">${r.label}</div><div class="value">${r.count}</div></div>`)
    .join("");
}

async function loadRows() {
  const cfg = TABLE_CONFIG[currentTab];
  el("pageTitle").textContent = cfg.label;
  setStatus("Loading...");

  const { data, error } = await supabase.from(cfg.table).select("*").order("id", { ascending: false });
  if (error) {
    rows = [];
    renderTable();
    setStatus(`Load error (${cfg.table}): ${error.message}`, true);
    return;
  }
  rows = data || [];
  renderTable();
  setStatus(`Loaded ${rows.length} rows from ${cfg.table}.`);
}

function renderTable() {
  const cfg = TABLE_CONFIG[currentTab];
  const q = el("searchInput").value.trim().toLowerCase();
  const filtered = q
    ? rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q))
    : rows;

  const cols = cfg.columns;
  el("tableHead").innerHTML = `
    <tr>
      <th>ID</th>
      ${cols.map((c) => `<th>${c.label}</th>`).join("")}
      <th>Actions</th>
    </tr>
  `;

  el("tableBody").innerHTML = filtered.length
    ? filtered.map((row) => `
        <tr>
          <td>${row.id ?? ""}</td>
          ${cols.map((c) => `<td>${escapeHtml(String(row[c.key] ?? ""))}</td>`).join("")}
          <td class="actions">
            <button class="btn-secondary" onclick="window.__editRow('${row.id}')">Edit</button>
            <button class="btn-danger" onclick="window.__deleteRow('${row.id}')">Delete</button>
          </td>
        </tr>
      `).join("")
    : `<tr><td colspan="${cols.length + 2}">Data မရှိသေးပါ။</td></tr>`;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function openModal(row = null) {
  const cfg = TABLE_CONFIG[currentTab];
  editingId = row ? row.id : null;
  el("modalTitle").textContent = row ? `Edit ${cfg.label}` : `Add ${cfg.label}`;

  el("formFields").innerHTML = cfg.columns.map((c) => {
    const val = row ? (row[c.key] ?? "") : "";
    const req = c.required ? "required" : "";
    if (c.type === "textarea") {
      return `<div class="field"><label>${c.label}</label><textarea name="${c.key}" rows="3" ${req}>${escapeHtml(String(val))}</textarea></div>`;
    }
    return `<div class="field"><label>${c.label}</label><input type="${c.type}" name="${c.key}" value="${escapeHtml(String(val))}" ${req} /></div>`;
  }).join("");

  el("formModal").classList.add("open");
}

function closeModal() {
  el("formModal").classList.remove("open");
  editingId = null;
}

window.__editRow = (id) => {
  const row = rows.find((r) => String(r.id) === String(id));
  if (row) openModal(row);
};

window.__deleteRow = async (id) => {
  if (!confirm("ဒီ record ကို ဖျက်မှာ သေချာလား?")) return;
  const cfg = TABLE_CONFIG[currentTab];
  const { error } = await supabase.from(cfg.table).delete().eq("id", id);
  if (error) {
    setStatus(`Delete error: ${error.message}`, true);
    return;
  }
  setStatus("Deleted.");
  await Promise.all([loadRows(), loadStats()]);
};

el("crudForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const cfg = TABLE_CONFIG[currentTab];
  const formData = new FormData(e.target);
  const payload = {};

  cfg.columns.forEach((c) => {
    const raw = formData.get(c.key);
    payload[c.key] = c.type === "number" && raw !== "" ? Number(raw) : raw;
  });

  const query = editingId
    ? supabase.from(cfg.table).update(payload).eq("id", editingId)
    : supabase.from(cfg.table).insert([payload]);

  const { error } = await query;
  if (error) {
    setStatus(`Save error: ${error.message}`, true);
    return;
  }
  closeModal();
  setStatus("Saved successfully.");
  await Promise.all([loadRows(), loadStats()]);
});

document.querySelectorAll(".nav-btn[data-tab]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    document.querySelectorAll(".nav-btn[data-tab]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    await loadRows();
  });
});

el("addBtn").addEventListener("click", () => openModal(null));
el("cancelModalBtn").addEventListener("click", closeModal);
el("refreshBtn").addEventListener("click", () => Promise.all([loadRows(), loadStats()]));
el("searchInput").addEventListener("input", renderTable);
el("logoutBtn").addEventListener("click", async () => {
  await supabase.auth.signOut();
  window.location.href = "login.html";
});

(async () => {
  const ok = await checkAuth();
  if (!ok) return;
  await Promise.all([loadStats(), loadRows()]);
})();