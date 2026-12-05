
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

(function () {
  console.log("Area Connect authentication started.");

  const client = createClient(
    "https://afgtsehcpwhlfcluigrn.supabase.co",
    "sb_publishable_ufwOyI9JRXU1kt6_r-fMqQ_tY5TxIKV"
  );

  window.areaConnectSupabase = client;

  const screen = document.createElement("div");

  screen.style.cssText = `
    position:fixed;
    inset:0;
    z-index:999999;
    background:#071321;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:20px;
    font-family:Arial,sans-serif;
  `;

  screen.innerHTML = `
    <div style="
      background:white;
      color:#17231e;
      padding:25px;
      border-radius:16px;
      width:100%;
      max-width:400px;
      box-sizing:border-box;
    ">

      <h2>Welcome to Area Connect</h2>

      <p id="ac-description">Sign in to your account.</p>

      <form id="ac-form">

        <input
          id="ac-name"
          type="text"
          placeholder="Full name"
          autocomplete="name"
          style="
            display:none;
            width:100%;
            box-sizing:border-box;
            padding:13px;
            margin:8px 0;
          "
        >

        <input
          id="ac-email"
          type="email"
          placeholder="Email address"
          autocomplete="email"
          required
          style="
            width:100%;
            box-sizing:border-box;
            padding:13px;
            margin:8px 0;
          "
        >

        <input
          id="ac-password"
          type="password"
          placeholder="Password"
          autocomplete="current-password"
          minlength="6"
          required
          style="
            width:100%;
            box-sizing:border-box;
            padding:13px;
            margin:8px 0;
          "
        >

        <button
          type="submit"
          id="ac-submit"
          style="
            width:100%;
            padding:14px;
            background:#176b50;
            color:white;
            border:0;
            border-radius:8px;
          "
        >
          Sign in
        </button>

      </form>

      <p id="ac-status" role="status"></p>

      <button id="ac-switch" type="button">
        Create an account
      </button>

      <button id="ac-guest" type="button">
        Continue as guest
      </button>

    </div>
  `;

  document.body.appendChild(screen);

  const get = id => document.getElementById(id);

  let mode = "login";

  get("ac-switch").onclick = function () {
    mode = mode === "login" ? "register" : "login";

    get("ac-name").style.display =
      mode === "register" ? "block" : "none";

    get("ac-name").required = mode === "register";

    get("ac-password").autocomplete =
      mode === "register" ? "new-password" : "current-password";

    get("ac-description").textContent =
      mode === "register"
        ? "Create your Area Connect account."
        : "Sign in to your account.";

    get("ac-submit").textContent =
      mode === "register" ? "Create account" : "Sign in";

    get("ac-switch").textContent =
      mode === "register"
        ? "Already registered? Sign in"
        : "Create an account";

    get("ac-status").textContent = "";
  };

  get("ac-guest").onclick = function () {
    screen.remove();
  };

  get("ac-form").onsubmit = async function (event) {
    event.preventDefault();

    const button = get("ac-submit");
    const status = get("ac-status");

    button.disabled = true;
    status.textContent = "Please wait...";

    try {
      const email = get("ac-email").value.trim();
      const password = get("ac-password").value;

      if (mode === "register") {
        const fullName = get("ac-name").value.trim();

        if (!fullName) {
          throw new Error("Please enter your full name.");
        }

        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName
            }
          }
        });

        if (error) throw error;

        if (data.session) {
          status.textContent = "Account created successfully.";
          screen.remove();
        } else {
          status.textContent =
            "Account created. Check your email to confirm your account.";
        }

      } else {
        const { error } = await client.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        screen.remove();
        alert("You are signed in successfully.");
      }

    } catch (error) {
      status.textContent =
        error.message || "Something went wrong. Please try again.";
    } finally {
      button.disabled = false;
    }
  };

  client.auth.getSession()
    .then(({ data, error }) => {
      if (error) {
        get("ac-status").textContent = error.message;
        return;
      }

      if (data.session) {
        screen.remove();
      }
    })
    .catch(error => {
      get("ac-status").textContent =
        error.message || "Could not check your login session.";
    });

  console.log("Area Connect authentication loaded successfully.");

})();
