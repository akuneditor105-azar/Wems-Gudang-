

/* =====================================
   WEMS GUDANG PROFESIONAL
   Modul: Login dan Hak Akses
   ===================================== */

(function () {
  "use strict";

  // 1. Periksa konfigurasi
  if (!window.supabase || !window.WEMS_CONFIG) {
    document.body.innerHTML =
      "<h2>WEMS: Konfigurasi aplikasi tidak ditemukan.</h2>";
    return;
  }

  // 2. Hubungkan Supabase
  const supabaseClient = window.supabase.createClient(
    window.WEMS_CONFIG.SUPABASE_URL,
    window.WEMS_CONFIG.SUPABASE_PUBLISHABLE_KEY
  );

  // 3. Tampilan dasar
  document.body.innerHTML = `
    <header style="
      background:#123b63;
      color:white;
      padding:22px;
      text-align:center">
      <h1>WEMS GUDANG</h1>
      <p>Warehouse Management System</p>
    </header>

    <main style="
      max-width:480px;
      margin:35px auto;
      padding:20px">

      <section id="appContent" style="
        background:white;
        padding:25px;
        border-radius:15px;
        box-shadow:0 4px 15px rgba(0,0,0,.08)">

        <h2>Login WEMS</h2>
        <p>Silakan masuk menggunakan akun Anda.</p>

        <form id="loginForm">
          <label>Email</label>
          <input
            id="email"
            type="email"
            autocomplete="username"
            required
            style="width:100%;padding:13px;margin:8px 0 16px">

          <label>Password</label>
          <input
            id="password"
            type="password"
            autocomplete="current-password"
            required
            style="width:100%;padding:13px;margin:8px 0 16px">

          <button id="loginButton" type="submit"
            style="width:100%;padding:14px;
            background:#123b63;color:white;
            border:0;border-radius:8px;font-weight:bold">
            MASUK
          </button>
        </form>

        <p id="message" role="status"></p>
      </section>
    </main>

    <footer style="
      text-align:center;
      padding:20px;
      color:#64748b">
      WEMS Gudang Profesional
    </footer>
  `;

  const content = document.getElementById("appContent");
  const message = document.getElementById("message");
  const loginForm = document.getElementById("loginForm");
  const loginButton = document.getElementById("loginButton");

  // 4. Nama role untuk tampilan
  const roleNames = {
    ADMIN_1: "Admin 1",
    ADMIN_2: "Admin 2",
    OPERATOR: "Operator",
    CHECKER: "Checker",
    DRIVER: "Driver"
  };

  // 5. Periksa role pengguna di database
  async function loadUser(user) {
    content.innerHTML = "<h2>Memeriksa hak akses...</h2>";

    const { data: roleData, error } = await supabaseClient
      .from("wems_user_roles")
      .select("role_code, app_access, is_active")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      content.innerHTML = `
        <h2>Hak akses belum dapat diperiksa</h2>
        <p id="roleError"></p>
        <button id="retryButton">Coba lagi</button>
        <button id="logoutButton" style="margin-top:10px">
          Keluar
        </button>
      `;
      document.getElementById("roleError").textContent =
        error.message;
      document.getElementById("retryButton").onclick =
        () => loadUser(user);
      document.getElementById("logoutButton").onclick =
        logout;
      return;
    }

    if (!roleData || roleData.is_active !== true) {
      await supabaseClient.auth.signOut();
      showLoginMessage(
        "Akun tidak ditemukan atau sedang tidak aktif."
      );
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
        <button id="logoutButton">Keluar</button>
      `;
      document.getElementById("logoutButton").onclick =
        logout;
      return;
    }

    // 6. Dashboard awal
    content.innerHTML = `
      <h2>Dashboard WEMS Gudang</h2>
      <p>Login berhasil.</p>

      <hr>

      <p><strong>Email:</strong></p>
      <p id="userEmail"></p>

      <p><strong>Hak akses:</strong></p>
      <p id="userRole"></p>

      <p><strong>Status akun:</strong></p>
      <p>Aktif</p>

      <hr>

      <p>Selamat datang di WEMS Gudang.</p>

      <button id="logoutButton"
        style="padding:13px;background:#b42318;
        color:white;border:0;border-radius:8px">
        KELUAR
      </button>
    `;

    document.getElementById("userEmail").textContent =
      user.email || "-";

    document.getElementById("userRole").textContent =
      roleNames[role];

    document.getElementById("logoutButton").onclick =
      logout;
  }

  // 7. Pesan login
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

  // 8. Proses login
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    loginButton.disabled = true;
    loginButton.textContent = "MEMERIKSA...";
    message.textContent = "Menghubungkan ke Supabase...";

    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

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

  // 9. Keluar dari aplikasi
  async function logout() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      alert("Gagal keluar: " + error.message);
      return;
    }

    location.reload();
  }

  // 10. Periksa sesi yang masih aktif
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
