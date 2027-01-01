 
/* =========================================
   WEMS GUDANG PROFESIONAL
   Modul:
   - Login dan Hak Akses
   - Dashboard
   - Customer Management
   ========================================= */

(function () {
  "use strict";

  if (!window.supabase || !window.WEMS_CONFIG) {
    document.body.innerHTML =
      "<h2>WEMS: Konfigurasi aplikasi tidak ditemukan.</h2>";
    return;
  }

  const db = window.supabase.createClient(
    window.WEMS_CONFIG.SUPABASE_URL,
    window.WEMS_CONFIG.SUPABASE_PUBLISHABLE_KEY
  );

  document.body.innerHTML = `
    <style>
     
/* ===== STYLE DASAR WEMS ===== */

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f3f6fb;
  font-family: Arial, sans-serif;
  color: #172b45;
}

.header h1 {
  margin: 0;
}

.header p {
  margin-bottom: 0;
}

.panel {
  background: white;
  padding: 20px;
  border-radius: 14px;
  box-shadow: 0 3px 12px #0000000c;
  margin-bottom: 18px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.metric {
  background: white;
  padding: 17px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.metric small {
  color: #64748b;
}

.metric strong {
  display: block;
  font-size: 25px;
  margin-top: 10px;
  color: #123b63;
}

button {
  padding: 12px 16px;
  border: 0;
  border-radius: 8px;
  background: #123b63;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

button:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.logout, .danger {
  background: #b42318;
}

.secondary {
  background: #64748b;
}

.success {
  background: #15805d;
}

input, textarea {
  width: 100%;
  padding: 13px;
  margin: 8px 0 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 15px;
  font-family: Arial, sans-serif;
}

textarea {
  min-height: 85px;
  resize: vertical;
}

label {
  display: block;
  font-weight: bold;
  font-size: 14px;
}

.muted {
  color: #64748b;
}

.error {
  color: #b42318;
}

.notice {
  color: #126b4d;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th, td {
  padding: 12px 9px;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
  vertical-align: top;
}

th {
  background: #f8fafc;
}

.status {
  display: inline-block;
  padding: 5px 8px;
  background: #eaf2fb;
  border-radius: 6px;
  font-size: 12px;
}

.actions {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}

.actions button {
  padding: 8px 10px;
  font-size: 12px;
}

.menu {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 15px 0;
}

.menu button {
  flex: 1;
  min-width: 130px;
}

.search {
  margin-top: 12px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.full {
  grid-column: 1 / -1;
}

a {
  color: #1264a3;
}

@media (max-width: 520px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .full {
    grid-column: auto;
  }

  .container {
    padding: 12px;
  }

  .panel {
    padding: 15px;
  }
}
 
/* ===== MODERN WEMS DASHBOARD ===== */

body {
  background: #f3f6fb;
  color: #172b45;
  font-family: Inter, Arial, sans-serif;
}

.header {
  background: linear-gradient(120deg, #102f50, #1765a0);
  padding: 24px;
  box-shadow: 0 5px 20px #123b6320;
}

.header h1 {
  font-size: 23px;
  letter-spacing: 1px;
}

.container {
  max-width: 1400px;
  padding: 24px;
}

.dashboard-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 22px;
}

.dashboard-top h2 {
  margin: 0;
  font-size: 25px;
  color: #102f50;
}

.dashboard-top p {
  color: #718096;
  margin-bottom: 0;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 22px;
}

.dashboard-card {
  background: white;
  border: 1px solid #e7edf5;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 18px #17365d08;
  min-width: 0;
}

.dashboard-card small {
  color: #718096;
  font-size: 13px;
}

.dashboard-card strong {
  display: block;
  font-size: 29px;
  color: #173d65;
  margin-top: 12px;
  overflow-wrap: anywhere;
}

.dashboard-card .card-icon {
  font-size: 23px;
  margin-bottom: 12px;
}

.dashboard-card.air {
  border-top: 4px solid #1686c9;
}

.dashboard-card.sea {
  border-top: 4px solid #15936a;
}

.dashboard-section {
  background: white;
  border: 1px solid #e7edf5;
  border-radius: 15px;
  padding: 21px;
  margin-bottom: 20px;
  box-shadow: 0 5px 18px #17365d08;
}

.dashboard-section h3 {
  margin-top: 0;
  color: #173d65;
}

.balance-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.balance-item {
  background: #f7f9fc;
  border-radius: 11px;
  padding: 15px;
}

.balance-item small {
  color: #718096;
}

.balance-item strong {
  display: block;
  font-size: 23px;
  margin-top: 8px;
  color: #173d65;
}

.progress-track {
  height: 10px;
  background: #e8eef5;
  border-radius: 20px;
  overflow: hidden;
  margin-top: 13px;
}

.progress-fill {
  height: 100%;
  border-radius: 20px;
  transition: width .3s ease;
}

.progress-fill.air {
  background: #1686c9;
}

.progress-fill.sea {
  background: #15936a;
}

.dashboard-actions {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.dashboard-actions button {
  min-height: 65px;
  background: #f1f6fc;
  color: #174b78;
  border: 1px solid #dce8f5;
  text-align: left;
}

.dashboard-actions button:hover {
  background: #e4effb;
}

.profile-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.profile-info p {
  margin: 6px 0;
  font-size: 14px;
}

.profile-label {
  display: inline-block;
  background: #e5f3ec;
  color: #16734d;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.dashboard-footer {
  color: #8190a3;
  font-size: 12px;
  margin-top: 20px;
}

@media (max-width: 850px) {
  .dashboard-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dashboard-actions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .container {
    padding: 13px;
  }

  .header {
    padding: 19px;
  }

  .dashboard-top h2 {
    font-size: 21px;
  }

  .dashboard-grid {
    gap: 10px;
  }

  .dashboard-card {
    padding: 15px;
  }

  .dashboard-card strong {
    font-size: 23px;
  }

  .balance-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-section {
    padding: 15px;
  }
}

    </style>

    <header class="header">
      <h1>WEMS GUDANG</h1>
      <p>Warehouse Management System</p>
    </header>

    <main class="container">
      <section id="appContent" class="panel">
        <h2>Login WEMS</h2>
        <p>Silakan masuk menggunakan akun Anda.</p>

        <form id="loginForm">
          <label>Email</label>
          <input id="email" type="email"
            autocomplete="username" required>

          <label>Password</label>
          <input id="password" type="password"
            autocomplete="current-password" required>

          <button id="loginButton" type="submit">MASUK</button>
        </form>

        <p id="message" role="status"></p>
      </section>
    </main>

    <footer style="text-align:center;padding:20px;color:#64748b">
      WEMS Gudang Profesional
    </footer>
  `;

  const content = document.getElementById("appContent");
  const message = document.getElementById("message");
  const loginForm = document.getElementById("loginForm");
  const loginButton = document.getElementById("loginButton");

  let currentUser = null;
  let currentRole = null;
  let customerCache = [];

  const roleNames = {
    ADMIN_1: "Admin 1",
    ADMIN_2: "Admin 2",
    OPERATOR: "Operator",
    CHECKER: "Checker",
    DRIVER: "Driver"
  };

  function isAdmin() {
    return currentRole === "ADMIN_1" ||
           currentRole === "ADMIN_2";
  }

  function formatNumber(value) {
    return Number(value || 0).toLocaleString("id-ID");
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function phoneForWhatsApp(phone) {
    let number = String(phone || "").replace(/\D/g, "");

    if (number.startsWith("0")) {
      number = "62" + number.slice(1);
    } else if (number.startsWith("8")) {
      number = "62" + number;
    }

    return number;
  }

  function showLoginMessage(text) {
    content.innerHTML = `
      <h2>Login WEMS</h2>
      <p id="loginMessage"></p>
      <button id="backButton">KEMBALI KE LOGIN</button>
    `;

    document.getElementById("loginMessage").textContent = text;

    document.getElementById("backButton").onclick =
      () => location.reload();
  }

  async function logout() {
    const { error } = await db.auth.signOut();

    if (error) {
      alert("Gagal keluar: " + error.message);
      return;
    }

    location.reload();
  }

  async function getCount(table) {
    const { count, error } = await db
      .from(table)
      .select("*", { count: "exact", head: true });

    if (error) throw error;
    return count || 0;
  }

  function bindLogout() {
    const button = document.getElementById("logoutButton");
    if (button) button.onclick = logout;
  }

  // ==============================
  // DASHBOARD
  // ==============================

  
async function loadDashboard(user, role) {
  content.innerHTML = `
    <h2>Memuat Dashboard WEMS...</h2>
    <p class="muted">Mengambil data operasional.</p>
  `;

  try {
    const [
      customerCount,
      markingCount,
      receiptCount,
      deliveryCount,
      balanceResult,
      deliveryResult
    ] = await Promise.all([
      getCount("wems_customers"),
      getCount("wems_markings"),
      getCount("wems_receipts"),
      getCount("wems_deliveries"),

      db.from("wems_marking_balances")
        .select("transport_type,total_received,total_sent,remaining_koli"),

      db.from("wems_deliveries")
        .select("id,delivery_no,delivery_status,transport_type,delivery_date,customer_id")
        .order("created_at", { ascending: false })
        .limit(8)
    ]);

    if (balanceResult.error) throw balanceResult.error;
    if (deliveryResult.error) throw deliveryResult.error;

    const summary = {
      UDARA: { received: 0, sent: 0, remaining: 0 },
      LAUT: { received: 0, sent: 0, remaining: 0 }
    };

    (balanceResult.data || []).forEach(item => {
      const type = item.transport_type;
      if (!summary[type]) return;

      summary[type].received += Number(item.total_received || 0);
      summary[type].sent += Number(item.total_sent || 0);
      summary[type].remaining += Number(item.remaining_koli || 0);
    });

    const deliveries = deliveryResult.data || [];
    const customerIds = [
      ...new Set(deliveries.map(item => item.customer_id))
    ];

    let customerMap = {};

    if (customerIds.length) {
      const { data, error } = await db
        .from("wems_customers")
        .select("id,customer_name")
        .in("id", customerIds);

      if (error) throw error;

      (data || []).forEach(customer => {
        customerMap[customer.id] = customer.customer_name;
      });
    }

    const deliveryRows = deliveries.length
      ? deliveries.map(item => `
          <tr>
            <td><strong>${escapeHTML(item.delivery_no)}</strong></td>
            <<td>
  <span class="status">
    ${item.transport_type === "UDARA"
      ? "✈️ AIR CARGO"
      : item.transport_type === "LAUT"
        ? "🚢 SEA CARGO"
        : escapeHTML(item.transport_type)}
  </span>
</td>
            )}</td>
            <td>${escapeHTML(item.transport_type)}</td>
            <td><span class="status">${escapeHTML(item.delivery_status)}</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="4" class="muted">
           Belum ada data pengiriman.
         </td></tr>`;

    function balanceSection(type, title, colorClass) {
      const data = summary[type];

      const received = data.received;
      const sent = data.sent;
      const remaining = data.remaining;

      const percentage = received > 0
        ? Math.min(100, Math.max(0, remaining / received * 100))
        : 0;

      return `
        <section class="dashboard-section">
          <h3>${title}</h3>

          <div class="balance-grid">
            <div class="balance-item">
              <small>Total Koli Diterima</small>
              <strong>${formatNumber(received)}</strong>
            </div>

            <div class="balance-item">
              <small>Koli Dipesan / Terkirim</small>
              <strong>${formatNumber(sent)}</strong>
            </div>

            <div class="balance-item">
              <small>Sisa Koli</small>
              <strong>${formatNumber(remaining)}</strong>
            </div>
          </div>

          <div class="progress-track">
            <div class="progress-fill ${colorClass}"
              style="width:${percentage}%"></div>
          </div>

          <p class="muted">
            Persentase sisa koli: ${percentage.toFixed(1)}%
          </p>
        </section>
      `;
    }

    content.innerHTML = `
      <div class="dashboard-top">
        <div>
          <h2>Dashboard WEMS</h2>
          <p>Ringkasan aktivitas dan operasional gudang.</p>
        </div>

        <button id="refreshButton">
          ↻ PERBARUI DATA
        </button>
      </div>

      <section class="dashboard-section profile-panel">
        <div class="profile-info">
          <p><strong>${escapeHTML(user.email)}</strong></p>
          <p>Hak akses: ${escapeHTML(roleNames[role] || role)}</p>
          <p>Status akun: <span class="profile-label">AKTIF</span></p>
        </div>

        <div>
          <span class="profile-label">WEMS GUDANG</span>
        </div>
      </section>

      <h3>Ringkasan Operasional</h3>

      <div class="dashboard-grid">
        <div class="dashboard-card">
          <div class="card-icon">👥</div>
          <small>Total Customer</small>
          <strong>${formatNumber(customerCount)}</strong>
        </div>

        <div class="dashboard-card">
          <div class="card-icon">🏷️</div>
          <small>Total Marking</small>
          <strong>${formatNumber(markingCount)}</strong>
        </div>

        <div class="dashboard-card">
          <div class="card-icon">📥</div>
          <small>Total Penerimaan</small>
          <strong>${formatNumber(receiptCount)}</strong>
        </div>

        <div class="dashboard-card">
          <div class="card-icon">🚚</div>
          <small>Total Pengiriman</small>
          <strong>${formatNumber(deliveryCount)}</strong>
        </div>
      </div>

      <h3>Monitoring Stok Gudang</h3>

      <section class="dashboard-section">
  <h3>📦 TOTAL CARGO INVENTORY</h3>

  <div class="balance-grid">
    <div class="balance-item">
      <small>Total Koli Diterima</small>
      <strong>${formatNumber(
        summary.UDARA.received + summary.LAUT.received
      )}</strong>
    </div>

    <div class="balance-item">
      <small>Total Koli Dipesan / Terkirim</small>
      <strong>${formatNumber(
        summary.UDARA.sent + summary.LAUT.sent
      )}</strong>
    </div>

    <div class="balance-item">
      <small>Total Sisa Koli</small>
      <strong>${formatNumber(
        summary.UDARA.remaining + summary.LAUT.remaining
      )}</strong>
    </div>
  </div>
</section>

${balanceSection("UDARA", "✈️ AIR INVENTORY", "air")}

${balanceSection("LAUT", "🚢 SEA INVENTORY", "sea")}
      <section class="dashboard-section">
        <h3>Pengiriman Terbaru</h3>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nomor SPK</th>
                <th>Customer</th>
                <th>Transportasi</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${deliveryRows}</tbody>
          </table>
        </div>
      </section>

      <section class="dashboard-section">
        <h3>Menu Operasional</h3>

        <div class="dashboard-actions">
          <button id="customerMenu">👥 DATA CUSTOMER</button>
          <button disabled>🏷️ DATA MARKING</button>
          <button disabled>📥 PENERIMAAN BARANG</button>
          <button disabled>🚚 PENGIRIMAN BARANG</button>
          <button disabled>📋 SURAT JALAN</button>
          <button disabled>📊 LAPORAN GUDANG</button>
          <button disabled>🚛 SPK DELIVERY</button>
          <button disabled>⚙️ PENGATURAN</button>
        </div>

        <p class="muted">
          Menu lainnya akan diaktifkan setelah modulnya selesai
          dibangun dan diuji.
        </p>
      </section>

      <button id="logoutButton" class="logout">
        KELUAR DARI WEMS
      </button>

      <p class="dashboard-footer">
        WEMS Gudang Profesional · Warehouse Management System
      </p>
    `;

    document.getElementById("refreshButton").onclick =
      () => loadDashboard(user, role);

    document.getElementById("customerMenu").onclick =
      () => loadCustomers();

    bindLogout();

  } catch (error) {
    content.innerHTML = `
      <section class="dashboard-section">
        <h2>Dashboard belum dapat dimuat</h2>
        <p class="error" id="dashboardError"></p>
        <button id="retryButton">COBA LAGI</button>
        <button id="logoutButton" class="logout">KELUAR</button>
      </section>
    `;

    document.getElementById("dashboardError").textContent =
      error.message;

    document.getElementById("retryButton").onclick =
      () => loadDashboard(user, role);

    bindLogout();
  }
}


  

  // ==============================
  // CUSTOMER: DAFTAR DAN PENCARIAN
  // ==============================

  async function loadCustomers() {
    content.innerHTML = `
      <h2>Data Customer</h2>
      <p class="muted">Mengambil data Customer...</p>
    `;

    try {
      const { data, error } = await db
        .from("wems_customers")
        .select(
          "id,customer_code,customer_name,phone,address,latitude,longitude,notes,created_at"
        )
        .order("customer_name", { ascending: true });

      if (error) throw error;

      customerCache = data || [];
      renderCustomers();

    } catch (error) {
      content.innerHTML = `
        <h2>Data Customer gagal dimuat</h2>
        <p class="error" id="customerError"></p>
        <button id="customerRetry">COBA LAGI</button>
        <button id="backDashboard" class="secondary">DASHBOARD</button>
      `;

      document.getElementById("customerError").textContent =
        error.message;

      document.getElementById("customerRetry").onclick =
        loadCustomers;

      document.getElementById("backDashboard").onclick =
        () => loadDashboard(currentUser, currentRole);
    }
  }

  function renderCustomers() {
    const admin = isAdmin();

    content.innerHTML = `
      <div style="display:flex;justify-content:space-between;
        align-items:center;gap:10px;flex-wrap:wrap">
        <div>
          <h2>Data Customer</h2>
          <p class="muted">Daftar seluruh Customer WEMS Gudang.</p>
        </div>
        <button id="backDashboard" class="secondary">
          DASHBOARD
        </button>
      </div>

      ${admin ? `
        <section class="panel">
          <h3 id="formTitle">Tambah Customer</h3>
          <form id="customerForm">
            <input type="hidden" id="customerId">

            <div class="form-grid">
              <div>
                <label for="customerCode">Kode Customer *</label>
                <input id="customerCode" maxlength="50"
                  placeholder="Contoh: JKT-001" required>
              </div>

              <div>
                <label for="customerName">Nama Customer *</label>
                <input id="customerName" maxlength="150"
                  placeholder="Nama Customer" required>
              </div>

              <div>
                <label for="customerPhone">Nomor WhatsApp</label>
                <input id="customerPhone" type="tel"
                  maxlength="30" placeholder="Contoh: 081234567890">
              </div>

              <div>
                <label for="customerAddress">Alamat Lengkap</label>
                <textarea id="customerAddress"
                  placeholder="Alamat lengkap Customer"></textarea>
              </div>

              <div>
                <label for="customerLatitude">Latitude</label>
                <input id="customerLatitude" type="number"
                  step="any" placeholder="Contoh: -6.200000">
              </div>

              <div>
                <label for="customerLongitude">Longitude</label>
                <input id="customerLongitude" type="number"
                  step="any" placeholder="Contoh: 106.816666">
              </div>

              <div class="full">
                <label for="customerNotes">Catatan</label>
                <textarea id="customerNotes"
                  placeholder="Catatan tambahan (opsional)"></textarea>
              </div>
            </div>

            <p class="muted">
              Kode Customer boleh menggunakan huruf, angka,
              dan tanda hubung (-).
            </p>

            <button id="saveCustomerButton" type="submit">
              SIMPAN CUSTOMER
            </button>
            <button id="cancelEditButton" type="button"
              class="secondary" style="display:none">
              BATAL EDIT
            </button>
            <p id="customerFormMessage" role="status"></p>
          </form>
        </section>
      ` : `
        <section class="panel">
          <p class="muted">
            Anda memiliki akses untuk melihat data Customer.
            Perubahan data hanya dapat dilakukan Admin.
          </p>
        </section>
      `}

      <section class="panel">
        <h3>Daftar Customer (${customerCache.length})</h3>

        <input id="customerSearch" class="search"
          placeholder="Cari kode, nama, telepon, atau alamat...">

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Customer</th>
                <th>Telepon</th>
                <th>Alamat</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody id="customerRows"></tbody>
          </table>
        </div>
      </section>

      <button id="logoutButton" class="logout">KELUAR</button>
    `;

    document.getElementById("backDashboard").onclick =
      () => loadDashboard(currentUser, currentRole);

    document.getElementById("customerSearch").addEventListener(
      "input",
      renderCustomerRows
    );

    if (admin) {
      document.getElementById("customerForm").addEventListener(
        "submit",
        saveCustomer
      );

      document.getElementById("cancelEditButton").onclick =
        resetCustomerForm;
    }

    renderCustomerRows();
    bindLogout();
  }

  function renderCustomerRows() {
    const search = (
      document.getElementById("customerSearch").value || ""
    ).trim().toLowerCase();

    const rows = customerCache.filter(customer => {
      const combined = [
        customer.customer_code,
        customer.customer_name,
        customer.phone,
        customer.address
      ].join(" ").toLowerCase();

      return combined.includes(search);
    });

    const tbody = document.getElementById("customerRows");

    if (!rows.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="muted">
            ${customerCache.length
              ? "Customer tidak ditemukan."
              : "Belum ada data Customer."}
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = rows.map(customer => {
      const phone = phoneForWhatsApp(customer.phone);

      const whatsapp = phone
        ? `<a href="https://wa.me/${encodeURIComponent(phone)}"
             target="_blank" rel="noopener">WhatsApp</a>`
        : `<span class="muted">Tidak tersedia</span>`;

      let mapUrl = "";

      if (
        customer.latitude !== null &&
        customer.longitude !== null
      ) {
        mapUrl =
          "https://www.google.com/maps?q=" +
          encodeURIComponent(
            customer.latitude + "," + customer.longitude
          );
      } else if (customer.address) {
        mapUrl =
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(customer.address);
      }

      const mapLink = mapUrl
        ? `<a href="${escapeHTML(mapUrl)}"
             target="_blank" rel="noopener">Buka Maps</a>`
        : `<span class="muted">Belum tersedia</span>`;

      return `
        <tr>
          <td>${escapeHTML(customer.customer_code)}</td>
          <td>${escapeHTML(customer.customer_name)}</td>
          <td>
            ${escapeHTML(customer.phone || "-")}<br>
            ${whatsapp}
          </td>
          <td>
            ${escapeHTML(customer.address || "-")}<br>
            ${mapLink}
          </td>
          <td>
            <div class="actions">
              ${isAdmin() ? `
                <button data-edit="${escapeHTML(customer.id)}">
                  EDIT
                </button>
              ` : ""}
              <button class="secondary"
                data-history="${escapeHTML(customer.id)}">
                RIWAYAT
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-edit]").forEach(button => {
      button.onclick = () =>
        editCustomer(button.getAttribute("data-edit"));
    });

    tbody.querySelectorAll("[data-history]").forEach(button => {
      button.onclick = () =>
        loadCustomerHistory(button.getAttribute("data-history"));
    });
  }

  // ==============================
  // CUSTOMER: SIMPAN DAN EDIT
  // ==============================

  async function saveCustomer(event) {
    event.preventDefault();

    const button = document.getElementById("saveCustomerButton");
    const status = document.getElementById("customerFormMessage");

    const id = document.getElementById("customerId").value;
    const code = document.getElementById("customerCode")
      .value.trim();
    const name = document.getElementById("customerName")
      .value.trim();

    const phone = document.getElementById("customerPhone")
      .value.trim();

    const address = document.getElementById("customerAddress")
      .value.trim();

    const latitudeText = document.getElementById("customerLatitude")
      .value.trim();

    const longitudeText = document.getElementById("customerLongitude")
      .value.trim();

    const notes = document.getElementById("customerNotes")
      .value.trim();

    if (!/^[A-Za-z0-9-]+$/.test(code)) {
      status.className = "error";
      status.textContent =
        "Kode hanya boleh berisi huruf, angka, dan tanda hubung (-).";
      return;
    }

    if (!name) {
      status.className = "error";
      status.textContent = "Nama Customer wajib diisi.";
      return;
    }

    if (
      (latitudeText && !longitudeText) ||
      (!latitudeText && longitudeText)
    ) {
      status.className = "error";
      status.textContent =
        "Latitude dan longitude harus diisi berpasangan.";
      return;
    }

    let latitude = null;
    let longitude = null;

    if (latitudeText && longitudeText) {
      latitude = Number(latitudeText);
      longitude = Number(longitudeText);

      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 || latitude > 90 ||
        longitude < -180 || longitude > 180
      ) {
        status.className = "error";
        status.textContent = "Koordinat Google Maps tidak valid.";
        return;
      }
    }

    const payload = {
      customer_code: code,
      customer_name: name,
      phone: phone || null,
      address: address || null,
      latitude,
      longitude,
      notes: notes || null
    };

    button.disabled = true;
    button.textContent = "MENYIMPAN...";
    status.className = "muted";
    status.textContent = "Sedang menyimpan data Customer...";

    try {
      let result;

      if (id) {
        result = await db
          .from("wems_customers")
          .update(payload)
          .eq("id", id);
      } else {
        result = await db
          .from("wems_customers")
          .insert(payload);
      }

      if (result.error) {
        if (result.error.code === "23505") {
          throw new Error(
            "Kode Customer sudah digunakan. Gunakan kode lain."
          );
        }

        throw result.error;
      }

      alert(
        id
          ? "Data Customer berhasil diperbarui."
          : "Customer berhasil ditambahkan."
      );

      await loadCustomers();

    } catch (error) {
      status.className = "error";
      status.textContent = error.message;
    } finally {
      button.disabled = false;
      button.textContent = "SIMPAN CUSTOMER";
    }
  }

  function editCustomer(id) {
    if (!isAdmin()) return;

    const customer = customerCache.find(item => item.id === id);
    if (!customer) return;

    document.getElementById("customerId").value = customer.id;
    document.getElementById("customerCode").value =
      customer.customer_code || "";
    document.getElementById("customerName").value =
      customer.customer_name || "";
    document.getElementById("customerPhone").value =
      customer.phone || "";
    document.getElementById("customerAddress").value =
      customer.address || "";
    document.getElementById("customerLatitude").value =
      customer.latitude ?? "";
    document.getElementById("customerLongitude").value =
      customer.longitude ?? "";
    document.getElementById("customerNotes").value =
      customer.notes || "";

    document.getElementById("formTitle").textContent =
      "Edit Customer";

    document.getElementById("saveCustomerButton").textContent =
      "SIMPAN PERUBAHAN";

    document.getElementById("cancelEditButton").style.display =
      "inline-block";

    document.getElementById("customerFormMessage").textContent =
      "Sedang mengedit: " + customer.customer_name;

    document.getElementById("customerForm").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function resetCustomerForm() {
    const form = document.getElementById("customerForm");
    if (!form) return;

    form.reset();

    document.getElementById("customerId").value = "";
    document.getElementById("formTitle").textContent =
      "Tambah Customer";

    document.getElementById("saveCustomerButton").textContent =
      "SIMPAN CUSTOMER";

    document.getElementById("cancelEditButton").style.display =
      "none";

    document.getElementById("customerFormMessage").textContent = "";
  }

  // ==============================
  // CUSTOMER: RIWAYAT PENGIRIMAN
  // ==============================

  async function loadCustomerHistory(customerId) {
    const customer = customerCache.find(item => item.id === customerId);
    if (!customer) return;

    content.innerHTML = `
      <h2>Riwayat Pengiriman Customer</h2>
      <p>${escapeHTML(customer.customer_name)}</p>
      <p class="muted">Mengambil riwayat pengiriman...</p>
    `;

    try {
      const { data, error } = await db
        .from("wems_deliveries")
        .select(
          "delivery_no,transport_type,delivery_status,delivery_date,created_at"
        )
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) throw error;

      const rows = data && data.length
        ? data.map(item => `
            <tr>
              <td>${escapeHTML(item.delivery_no)}</td>
              <td>${escapeHTML(item.transport_type)}</td>
              <td>${escapeHTML(item.delivery_status)}</td>
              <td>${escapeHTML(
                item.delivery_date
                  ? new Date(item.delivery_date).toLocaleDateString("id-ID")
                  : "-"
              )}</td>
            </tr>
          `).join("")
        : `<tr><td colspan="4" class="muted">
             Belum ada riwayat pengiriman.
           </td></tr>`;

      content.innerHTML = `
        <section class="panel">
          <h2>Riwayat Pengiriman</h2>
          <h3>${escapeHTML(customer.customer_name)}</h3>
          <p>Kode: ${escapeHTML(customer.customer_code)}</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nomor SPK</th>
                  <th>Transportasi</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </section>

        <button id="backCustomers">KEMBALI KE CUSTOMER</button>
        <button id="logoutButton" class="logout">KELUAR</button>
      `;

      document.getElementById("backCustomers").onclick =
        loadCustomers;

      bindLogout();

    } catch (error) {
      content.innerHTML = `
        <h2>Riwayat gagal dimuat</h2>
        <p class="error" id="historyError"></p>
        <button id="backCustomers">KEMBALI KE CUSTOMER</button>
      `;

      document.getElementById("historyError").textContent =
        error.message;

      document.getElementById("backCustomers").onclick =
        loadCustomers;
    }
  }

  // ==============================
  // LOGIN DAN PEMERIKSAAN ROLE
  // ==============================

  async function loadUser(user) {
    content.innerHTML = "<h2>Memeriksa hak akses...</h2>";

    const { data: roleData, error } = await db
      .from("wems_user_roles")
      .select("role_code,app_access,is_active")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      content.innerHTML = `
        <h2>Hak akses belum dapat diperiksa</h2>
        <p id="roleError"></p>
        <button id="retryButton">COBA LAGI</button>
        <button id="logoutButton" class="logout">KELUAR</button>
      `;

      document.getElementById("roleError").textContent =
        error.message;

      document.getElementById("retryButton").onclick =
        () => loadUser(user);

      bindLogout();
      return;
    }

    if (!roleData || roleData.is_active !== true) {
      await db.auth.signOut();
      showLoginMessage("Akun tidak ditemukan atau tidak aktif.");
      return;
    }

    const role = roleData.role_code;
    const access = roleData.app_access;

    if (!roleNames[role]) {
      await db.auth.signOut();
      showLoginMessage("Role akun tidak dikenali.");
      return;
    }

    if (access !== "WEMS" && access !== "BOTH") {
      content.innerHTML = `
        <h2>Akses aplikasi tidak tersedia</h2>
        <p>Akun ini tidak memiliki akses WEMS Gudang.</p>
        <button id="logoutButton" class="logout">KELUAR</button>
      `;

      bindLogout();
      return;
    }

    currentUser = user;
    currentRole = role;

    await loadDashboard(user, role);
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    loginButton.disabled = true;
    loginButton.textContent = "MEMERIKSA...";
    message.textContent = "Menghubungkan ke Supabase...";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const { data, error } = await db.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        message.textContent = "Login gagal: " + error.message;
        return;
      }

      await loadUser(data.user);

    } catch (error) {
      message.textContent =
        "Terjadi kesalahan: " + error.message;
    } finally {
      loginButton.disabled = false;
      loginButton.textContent = "MASUK";
    }
  });

  async function initializeApp() {
    const { data, error } = await db.auth.getSession();

    if (error) {
      message.textContent =
        "Gagal memeriksa sesi: " + error.message;
      return;
    }

    if (data.session) {
      await loadUser(data.session.user);
    }
  }

  initializeApp();

})();
