
/* =====================================
   WEMS GUDANG PROFESIONAL
   Modul: Login, Hak Akses, Dashboard
   ===================================== */

(function () {
  "use strict";

  if (!window.supabase || !window.WEMS_CONFIG) {
    document.body.innerHTML =
      "<h2>WEMS: Konfigurasi aplikasi tidak ditemukan.</h2>";
    return;
  }

  const supabaseClient = window.supabase.createClient(
    window.WEMS_CONFIG.SUPABASE_URL,
    window.WEMS_CONFIG.SUPABASE_PUBLISHABLE_KEY
  );

  document.body.innerHTML = `
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: #f1f5f9;
        font-family: Arial, sans-serif;
        color: #172b45;
      }
      .header {
        background: #123b63;
        color: white;
        padding: 22px;
      }
      .header h1 { margin: 0; font-size: 24px; }
      .header p { margin-bottom: 0; }
      .container {
        max-width: 1100px;
        margin: auto;
        padding: 20px;
      }
      .panel {
        background: white;
        padding: 20px;
        border-radius: 12px;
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
      .metric small { color: #64748b; }
      .metric strong {
        display: block;
        font-size: 25px;
        margin-top: 10px;
        color: #123b63;
      }
      .metric.air { border-left: 4px solid #1686c9; }
      .metric.sea { border-left: 4px solid #15936a; }
      button {
        padding: 12px 16px;
        border: 0;
        border-radius: 8px;
        background: #123b63;
        color: white;
        font-weight: bold;
        cursor: pointer;
      }
      button:disabled { opacity: .6; }
      .logout { background: #b42318; }
      .table-wrap { overflow-x: auto; }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
      }
      th, td {
        padding: 12px 9px;
        text-align: left;
        border-bottom: 1px solid #e2e8f0;
      }
      th { background: #f8fafc; }
      .status {
        display: inline-block;
        padding: 5px 8px;
        background: #eaf2fb;
        border-radius: 6px;
        font-size: 12px;
      }
      input {
        width: 100%;
        padding: 13px;
        margin: 8px 0 16px;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
      }
      .muted { color: #64748b; }
      .error { color: #b42318; }
      @media (min-width: 650px) {
        .grid { grid-template-columns: repeat(4, 1fr); }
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

          <button id="loginButton" type="submit">
            MASUK
          </button>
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

  const roleNames = {
    ADMIN_1: "Admin 1",
    ADMIN_2: "Admin 2",
    OPERATOR: "Operator",
    CHECKER: "Checker",
    DRIVER: "Driver"
  };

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

  function showLoginMessage(text) {
    content.innerHTML = `
      <h2>Login WEMS</h2>
      <p id="loginMessage"></p>
      <button id="backButton">Kembali ke Login</button>
    `;

    document.getElementById("loginMessage").textContent = text;

    document.getElementById("backButton").onclick =
      () => location.reload();
  }

  async function logout() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert("Gagal keluar: " + error.message);
      return;
    }

    location.reload();
  }

  async function getCount(table) {
    const { count, error } = await supabaseClient
      .from(table)
      .select("*", { count: "exact", head: true });

    if (error) throw error;
    return count || 0;
  }

  // Dashboard membaca data langsung dari database.
  async function loadDashboard(user, role) {
    content.innerHTML = `
      <h2>Memuat Dashboard WEMS...</h2>
      <p class="muted">Mengambil data dari Supabase.</p>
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

        supabaseClient
          .from("wems_marking_balances")
          .select(
            "transport_type,total_received,total_sent,remaining_koli"
          ),

        supabaseClient
          .from("wems_deliveries")
          .select(
            "id,delivery_no,delivery_status,transport_type,delivery_date,customer_id"
          )
          .order("created_at", { ascending: false })
          .limit(8)
      ]);

      if (balanceResult.error) throw balanceResult.error;
      if (deliveryResult.error) throw deliveryResult.error;

      const balances = balanceResult.data || [];
      const deliveries = deliveryResult.data || [];

      const summary = {
        UDARA: { received: 0, sent: 0, remaining: 0 },
        LAUT: { received: 0, sent: 0, remaining: 0 }
      };

      balances.forEach(item => {
        const type = item.transport_type;

        if (!summary[type]) return;

        summary[type].received += Number(item.total_received || 0);
        summary[type].sent += Number(item.total_sent || 0);
        summary[type].remaining += Number(item.remaining_koli || 0);
      });

      const customerIds = [
        ...new Set(deliveries.map(item => item.customer_id))
      ];

      let customerMap = {};

      if (customerIds.length) {
        const { data, error } = await supabaseClient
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
              <td>${escapeHTML(item.delivery_no)}</td>
              <td>${escapeHTML(
                customerMap[item.customer_id] || "Customer tidak ditemukan"
              )}</td>
              <td>${escapeHTML(item.transport_type)}</td>
              <td><span class="status">${
                escapeHTML(item.delivery_status)
              }</span></td>
            </tr>
          `).join("")
        : `<tr><td colspan="4" class="muted">
             Belum ada data pengiriman.
           </td></tr>`;

      content.innerHTML = `
        <div style="display:flex;justify-content:space-between;
          align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <h2>Dashboard WEMS Gudang</h2>
            <p class="muted">Selamat datang di WEMS Gudang.</p>
          </div>
          <button id="refreshButton">PERBARUI DATA</button>
        </div>

        <section class="panel">
          <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
          <p><strong>Hak akses:</strong> ${escapeHTML(roleNames[role])}</p>
          <p><strong>Status akun:</strong> Aktif</p>
        </section>

        <h3>Ringkasan Operasional</h3>

        <div class="grid">
          <div class="metric">
            <small>Total Customer</small>
            <strong>${formatNumber(customerCount)}</strong>
          </div>

          <div class="metric">
            <small>Total Marking</small>
            <strong>${formatNumber(markingCount)}</strong>
          </div>

          <div class="metric">
            <small>Total Penerimaan</small>
            <strong>${formatNumber(receiptCount)}</strong>
          </div>

          <div class="metric">
            <small>Total Pengiriman</small>
            <strong>${formatNumber(deliveryCount)}</strong>
          </div>
        </div>

        <h3>Saldo Koli UDARA</h3>
        <div class="grid">
          <div class="metric air">
            <small>Koli Diterima</small>
            <strong>${formatNumber(summary.UDARA.received)}</strong>
          </div>
          <div class="metric air">
            <small>Koli Dipesan / Terkirim</small>
            <strong>${formatNumber(summary.UDARA.sent)}</strong>
          </div>
          <div class="metric air">
            <small>Sisa Koli</small>
            <strong>${formatNumber(summary.UDARA.remaining)}</strong>
          </div>
        </div>

        <h3>Saldo Koli LAUT</h3>
        <div class="grid">
          <div class="metric sea">
            <small>Koli Diterima</small>
            <strong>${formatNumber(summary.LAUT.received)}</strong>
          </div>
          <div class="metric sea">
            <small>Koli Dipesan / Terkirim</small>
            <strong>${formatNumber(summary.LAUT.sent)}</strong>
          </div>
          <div class="metric sea">
            <small>Sisa Koli</small>
            <strong>${formatNumber(summary.LAUT.remaining)}</strong>
          </div>
        </div>

        <section class="panel" style="margin-top:20px">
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

        <section class="panel">
          <h3>Menu Operasional</h3>
          <p class="muted">
            Modul Customer, Marking, Penerimaan, Pengiriman,
            Laporan, dan SPK Delivery akan diaktifkan setelah
            masing-masing selesai dibangun dan diuji.
          </p>
        </section>

        <button id="logoutButton" class="logout">
          KELUAR
        </button>
      `;

      document.getElementById("refreshButton").onclick = () =>
        loadDashboard(user, role);

      document.getElementById("logoutButton").onclick = logout;

    } catch (error) {
      content.innerHTML = `
        <h2>Dashboard belum dapat dimuat</h2>
        <p class="error" id="dashboardError"></p>
        <button id="retryButton">COBA LAGI</button>
        <button id="logoutButton" class="logout">KELUAR</button>
      `;

      document.getElementById("dashboardError").textContent =
        error.message;

      document.getElementById("retryButton").onclick = () =>
        loadDashboard(user, role);

      document.getElementById("logoutButton").onclick = logout;
    }
  }

  // Pemeriksaan role dan akses.
  async function loadUser(user) {
    content.innerHTML = "<h2>Memeriksa hak akses...</h2>";

    const { data: roleData, error } = await supabaseClient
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

      document.getElementById("logoutButton").onclick = logout;
      return;
    }

    if (!roleData || roleData.is_active !== true) {
      await supabaseClient.auth.signOut();
      showLoginMessage("Akun tidak ditemukan atau tidak aktif.");
      return;
    }

    const role = roleData.role_code;
    const access = roleData.app_access;

    if (!roleNames[role]) {
      await supabaseClient.auth.signOut();
      showLoginMessage("Role akun tidak dikenali.");
      return;
    }

    if (access !== "WEMS" && access !== "BOTH") {
      content.innerHTML = `
        <h2>Akses aplikasi tidak tersedia</h2>
        <p>Akun ini tidak memiliki akses WEMS Gudang.</p>
        <button id="logoutButton" class="logout">KELUAR</button>
      `;

      document.getElementById("logoutButton").onclick = logout;
      return;
    }

    await loadDashboard(user, role);
  }

  // Proses login.
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    loginButton.disabled = true;
    loginButton.textContent = "MEMERIKSA...";
    message.textContent = "Menghubungkan ke Supabase...";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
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

  // Periksa sesi sebelumnya.
  async function initializeApp() {
    const { data, error } =
      await supabaseClient.auth.getSession();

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
