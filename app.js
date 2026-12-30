
const supabaseClient = window.supabase.createClient(
  window.WEMS_CONFIG.SUPABASE_URL,
  window.WEMS_CONFIG.SUPABASE_PUBLISHABLE_KEY
);

document.body.innerHTML = `
  <header>
    <h2>WEMS GUDANG</h2>
    <p>Warehouse Management System</p>
  </header>
  <main style="max-width:480px;margin:35px auto;padding:20px">
    <section style="background:white;padding:25px;border-radius:15px">
      <h2>Login WEMS</h2>
      <p>Masuk menggunakan akun Admin Anda.</p>
      <form id="loginForm">
        <label>Email</label>
        <input id="email" type="email" required
          style="width:100%;padding:13px;margin:8px 0 16px">
        <label>Password</label>
        <input id="password" type="password" required
          style="width:100%;padding:13px;margin:8px 0 16px">
        <button style="width:100%;padding:14px;background:#123b63;color:white;border:0;border-radius:8px">
          MASUK
        </button>
      </form>
      <p id="message"></p>
    </section>
  </main>
`;

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "Memeriksa akun...";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

  if (error) {
    message.textContent = "Login gagal: " + error.message;
    return;
  }

  message.textContent = "Login berhasil. Selamat datang, " +
    (data.user.email || "Admin") + ".";

  document.querySelector("main").innerHTML = `
    <h2>Dashboard WEMS</h2>
    <p>Anda berhasil masuk ke sistem.</p>
    <p>${data.user.email}</p>
    <button id="logout" style="padding:12px">Keluar</button>
  `;

  document.getElementById("logout").onclick = async () => {
    await supabaseClient.auth.signOut();
    location.reload();
  };
});
