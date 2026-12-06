
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://afgtsehcpwhlfcluigrn.supabase.co";
const SUPABASE_KEY = "sb_publishable_ufwOyI9JRXU1kt6_r-fMqQ_tY5TxIKV";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

window.areaConnectSupabase = supabase;

const style = document.createElement("style");

style.textContent = `
  html.ac-auth-pending,
  html.ac-auth-pending body {
    background: #071321 !important;
  }

  html.ac-auth-pending .app-shell {
    visibility: hidden !important;
  }

  #ac-auth-screen {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    overflow: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 22px;
    box-sizing: border-box;
    background:
      radial-gradient(circle at 15% 10%, #153c50 0, transparent 38%),
      linear-gradient(145deg, #071321, #0b2535 58%, #102f3b);
    color: #f5f8fb;
    font-family: system-ui, -apple-system, Segoe UI, sans-serif;
  }

  #ac-auth-screen * {
    box-sizing: border-box;
  }

  .ac-card {
    width: 100%;
    max-width: 460px;
    padding: 28px;
    border: 1px solid #29495a;
    border-radius: 22px;
    background: rgba(9, 25, 39, .97);
    box-shadow: 0 24px 80px #0008;
  }

  .ac-brand {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 24px;
    font-weight: 750;
  }

  .ac-mark {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #31b8b0, #2878a6);
    font-size: 20px;
    font-weight: 800;
  }

  .ac-kicker {
    color: #68c9c3;
    font-size: 11px;
    letter-spacing: 1.7px;
    font-weight: 800;
  }

  .ac-card h1 {
    font-size: 27px;
    line-height: 1.18;
    margin: 9px 0 12px;
  }

  .ac-copy {
    color: #b8c7d2;
    line-height: 1.6;
    font-size: 14px;
  }

  .ac-points {
    display: grid;
    gap: 10px;
    margin: 20px 0;
  }

  .ac-point {
    padding: 12px 14px;
    border: 1px solid #294454;
    border-radius: 12px;
    color: #dce7ee;
    font-size: 13px;
  }

  .ac-panel {
    margin: 10px 0;
    border: 1px solid #294454;
    border-radius: 12px;
    overflow: hidden;
  }

  .ac-panel summary {
    cursor: pointer;
    padding: 13px 14px;
    font-weight: 650;
  }

  .ac-panel p {
    padding: 0 14px 14px;
    margin: 0;
    color: #b8c7d2;
    font-size: 13px;
    line-height: 1.55;
  }

  .ac-agree {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    margin: 17px 0;
    color: #dce7ee;
    font-size: 13px;
    line-height: 1.45;
  }

  .ac-agree input {
    width: 18px;
    height: 18px;
    accent-color: #32aaa4;
    flex: none;
  }

  .ac-field {
    width: 100%;
    margin: 7px 0;
    padding: 14px;
    border: 1px solid #365466;
    border-radius: 10px;
    background: #0d2030;
    color: #fff;
    font: inherit;
    outline: none;
  }

  .ac-field:focus {
    border-color: #54c6be;
  }

  .ac-btn {
    width: 100%;
    border: 0;
    border-radius: 11px;
    padding: 14px 16px;
    margin-top: 10px;
    background: linear-gradient(100deg, #168f91, #2677a7);
    color: white;
    font-weight: 750;
    font-size: 15px;
    cursor: pointer;
  }

  .ac-btn:disabled {
    opacity: .55;
    cursor: wait;
  }

  .ac-link {
    display: block;
    width: 100%;
    border: 0;
    background: none;
    color: #7bd5d0;
    padding: 14px 5px 0;
    font: inherit;
    cursor: pointer;
  }

  .ac-status {
    min-height: 22px;
    margin: 12px 0 0;
    color: #ffd28a;
    font-size: 13px;
    line-height: 1.45;
  }

  .ac-hidden {
    display: none !important;
  }
`;

document.head.appendChild(style);

const screen = document.createElement("div");
screen.id = "ac-auth-screen";

screen.innerHTML = `
  <main class="ac-card">

    <div class="ac-brand">
      <span class="ac-mark">A</span>
      <span>AREA CONNECT</span>
    </div>

    <section id="ac-welcome">

      <div class="ac-kicker">
        YOUR AREA. YOUR CONNECTIONS.
      </div>

      <h1>Welcome to Area Connect</h1>

      <p class="ac-copy">
        Discover businesses and services around you,
        find useful local information, explore events,
        and connect with people in your community.
      </p>

      <div class="ac-points">
        <div class="ac-point">
          ⌖ &nbsp; Discover nearby businesses, professionals, and services.
        </div>

        <div class="ac-point">
          ◎ &nbsp; Explore local updates, activities, and events.
        </div>

        <div class="ac-point">
          ✉ &nbsp; Connect and make enquiries directly.
        </div>
      </div>

      <details class="ac-panel">
        <summary>About Area Connect</summary>
        <p>
          Area Connect is a location-based community and services
          platform. It helps people discover what is available
          around selected areas and helps businesses and service
          providers become easier to find.
        </p>
      </details>

      <details class="ac-panel">
        <summary>Terms of Service</summary>
        <p>
          Use Area Connect lawfully and respectfully. Information
          and listings should be accurate. Do not post misleading,
          harmful, unlawful, or abusive content. Users are responsible
          for their interactions, enquiries, transactions, and the
          information they share. Access may be restricted for misuse
          of the platform.
        </p>
      </details>

      <details class="ac-panel">
        <summary>Privacy Policy</summary>
        <p>
          Account details and information you provide are used to
          operate your account and platform features. Location and
          profile information may help display relevant local content.
          Do not publish private information you do not want other
          users to see. You can manage available profile visibility
          and contact preferences in settings. This summary must be
          replaced with the final full privacy policy before public launch.
        </p>
      </details>

      <label class="ac-agree">
        <input id="ac-consent" type="checkbox">
        <span>
          I have read and agree to the Terms of Service
          and Privacy Policy.
        </span>
      </label>

      <button class="ac-btn" id="ac-continue" disabled>
        Agree and continue
      </button>

    </section>

    <section id="ac-account" class="ac-hidden">

      <div class="ac-kicker" id="ac-mode-label">
        YOUR ACCOUNT
      </div>

      <h1 id="ac-heading">Sign in</h1>

      <p class="ac-copy" id="ac-description">
        Sign in to continue to Area Connect.
      </p>

      <form id="ac-form">

        <input
          class="ac-field ac-hidden"
          id="ac-name"
          type="text"
          placeholder="Full name"
          autocomplete="name"
        >

        <input
          class="ac-field"
          id="ac-email"
          type="email"
          placeholder="Email address"
          autocomplete="email"
          required
        >

        <input
          class="ac-field"
          id="ac-password"
          type="password"
          placeholder="Password"
          autocomplete="current-password"
          minlength="6"
          required
        >

        <button class="ac-btn" id="ac-submit" type="submit">
          Sign in
        </button>

      </form>

      <button class="ac-link" id="ac-switch" type="button">
        New to Area Connect? Create an account
      </button>

      <button class="ac-link" id="ac-back" type="button">
        Back to welcome
      </button>

    </section>

    <p class="ac-status" id="ac-status" role="status" aria-live="polite">
      Checking your account…
    </p>

  </main>
`;

document.body.appendChild(screen);

const $ = id => document.getElementById(id);

let mode = "login";
let accepted = false;

function revealApp() {
  document.documentElement.classList.remove("ac-auth-pending");
  screen.remove();
}

function showAccount(nextMode) {
  mode = nextMode;

  $("ac-welcome").classList.add("ac-hidden");
  $("ac-account").classList.remove("ac-hidden");

  $("ac-name").classList.toggle(
    "ac-hidden",
    mode !== "register"
  );

  $("ac-name").required = mode === "register";

  $("ac-password").autocomplete =
    mode === "register"
      ? "new-password"
      : "current-password";

  $("ac-heading").textContent =
    mode === "register"
      ? "Create your account"
      : "Sign in";

  $("ac-mode-label").textContent =
    mode === "register"
      ? "JOIN YOUR COMMUNITY"
      : "WELCOME BACK";

  $("ac-description").textContent =
    mode === "register"
      ? "Start with your name, email, and a secure password."
      : "Sign in to continue to Area Connect.";

  $("ac-submit").textContent =
    mode === "register"
      ? "Create account"
      : "Sign in";

  $("ac-switch").textContent =
    mode === "register"
      ? "Already have an account? Sign in"
      : "New to Area Connect? Create an account";

  $("ac-status").textContent = "";
}

$("ac-consent").addEventListener("change", event => {
  accepted = event.target.checked;
  $("ac-continue").disabled = !accepted;
});

$("ac-continue").addEventListener("click", () => {
  if (!accepted) return;

  try {
    localStorage.setItem(
      "areaConnectWelcomeAccepted",
      "true"
    );
  } catch (error) {}

  showAccount("register");
});

$("ac-switch").addEventListener("click", () => {
  showAccount(
    mode === "login" ? "register" : "login"
  );
});

$("ac-back").addEventListener("click", () => {
  $("ac-account").classList.add("ac-hidden");
  $("ac-welcome").classList.remove("ac-hidden");
  $("ac-status").textContent = "";
});

// SIGN OUT
// This clears the saved login session, not the user's account or profile.
const signOutButton = document.getElementById("ac-sign-out");

if (signOutButton) {
  signOutButton.addEventListener("click", async () => {
    signOutButton.disabled = true;

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      $("profileMenu")?.classList.add("hidden");

    } catch (error) {
      alert(
        error?.message ||
        "We could not sign you out. Please try again."
      );

    } finally {
      signOutButton.disabled = false;
    }
  });
}

$("ac-form").addEventListener("submit", async event => {
  event.preventDefault();

  const button = $("ac-submit");

  button.disabled = true;

  $("ac-status").textContent =
    mode === "register"
      ? "Creating your account…"
      : "Signing you in…";

  try {
    const email = $("ac-email").value.trim();
    const password = $("ac-password").value;

    if (mode === "register") {
      const fullName = $("ac-name").value.trim();

      if (!fullName) {
        throw new Error("Please enter your full name.");
      }

      const { data, error } = await supabase.auth.signUp({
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
        $("ac-status").textContent =
          "Account created. Opening Area Connect…";

        revealApp();
      } else {
        $("ac-status").textContent =
          "Your account was created. Check your email for the confirmation link, then sign in.";

        showAccount("login");
      }

    } else {
      const { error } =
        await supabase.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      $("ac-status").textContent =
        "Signed in. Opening Area Connect…";

      revealApp();
    }

  } catch (error) {
    $("ac-status").textContent =
      error?.message ||
      "We could not complete that request. Please try again.";

  } finally {
    button.disabled = false;
  }
});

supabase.auth.getSession()
  .then(({ data, error }) => {

    if (error) {
      $("ac-status").textContent =
        "We could not verify your session. Please sign in again. " +
        error.message;
      return;
    }

    if (data.session) {
      revealApp();
      return;
    }

    let previouslyAccepted = false;

    try {
      previouslyAccepted =
        localStorage.getItem("areaConnectWelcomeAccepted") === "true";
    } catch (error) {}

    if (previouslyAccepted) {
      showAccount("login");
    } else {
      $("ac-status").textContent =
        "Please review the information and continue to your account.";
    }

  })
  .catch(error => {
    $("ac-status").textContent =
      "Authentication could not start: " +
      (error?.message || "Please try again.");
  });

// Only respond to a real sign-out.
// INITIAL_SESSION without a session must not skip the welcome screen.
supabase.auth.onAuthStateChange((event, session) => {

  if (event === "SIGNED_OUT") {

    document.documentElement.classList.add(
      "ac-auth-pending"
    );

    if (!document.body.contains(screen)) {
      document.body.appendChild(screen);
    }

    showAccount("login");
  }

});
