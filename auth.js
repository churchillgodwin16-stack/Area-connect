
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
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: max(22px, env(safe-area-inset-top)) 16px
      max(28px, env(safe-area-inset-bottom));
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
    max-width: 480px;
    margin: auto 0;
    padding: 25px;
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
    display: block;
    width: 100%;
    min-width: 0;
    margin: 7px 0;
    padding: 13px 14px;
    border: 1px solid #365466;
    border-radius: 10px;
    background: #0d2030;
    color: #fff;
    font: inherit;
    outline: none;
  }

  .ac-field::placeholder {
    color: #91a9ba;
  }

  .ac-field:focus {
    border-color: #54c6be;
    box-shadow: 0 0 0 2px #54c6be22;
  }

  .ac-field option {
    background: #0d2030;
    color: white;
  }

  .ac-label {
    display: block;
    margin: 13px 0 3px;
    color: #b8d0df;
    font-size: 12px;
    font-weight: 700;
  }

  .ac-section-title {
    margin: 23px 0 7px;
    padding-bottom: 8px;
    border-bottom: 1px solid #294454;
    color: #70d0c9;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: .7px;
  }

  .ac-hint {
    margin: 3px 0 8px;
    color: #91a9ba;
    font-size: 11px;
    line-height: 1.5;
  }

  .ac-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 9px;
  }

  .ac-grid > div {
    min-width: 0;
  }

  .ac-btn {
    width: 100%;
    border: 0;
    border-radius: 11px;
    padding: 14px 16px;
    margin-top: 12px;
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

  @media (max-width: 380px) {
    .ac-card {
      padding: 19px;
    }

    .ac-grid {
      grid-template-columns: 1fr;
    }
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

        <div id="ac-register-fields" class="ac-hidden">

          <div class="ac-section-title">PERSONAL ACCOUNT DETAILS</div>

          <label class="ac-label" for="ac-name">Full name *</label>
          <input
            class="ac-field"
            id="ac-name"
            type="text"
            placeholder="Your full name"
            autocomplete="name"
          >

          <label class="ac-label" for="ac-username">Username *</label>
          <input
            class="ac-field"
            id="ac-username"
            type="text"
            placeholder="Choose a username"
            autocomplete="username"
            minlength="3"
            maxlength="30"
          >

          <div class="ac-section-title">BUSINESS OR PROFESSIONAL DETAILS</div>

          <label class="ac-label" for="ac-account-type">Account type *</label>
          <select class="ac-field" id="ac-account-type">
            <option value="">Choose account type</option>
            <option value="Shop">Shop — I sell products</option>
            <option value="Office">Office — I represent a business or organization</option>
            <option value="Individual Service">Individual Service — I provide a service</option>
          </select>

          <label class="ac-label" for="ac-business-name">
            Business or professional name *
          </label>
          <input
            class="ac-field"
            id="ac-business-name"
            type="text"
            placeholder="Business or professional name"
          >

          <label class="ac-label" for="ac-description-field">
            What does your business or service do? *
          </label>
          <textarea
            class="ac-field"
            id="ac-description-field"
            rows="3"
            maxlength="500"
            placeholder="Briefly describe what you offer"
          ></textarea>

          <label class="ac-label" for="ac-profession">Profession or service *</label>
          <select class="ac-field" id="ac-profession">
            <option value="">Choose your profession</option>
            <option>POP installer</option>
            <option>Builder</option>
            <option>Architect</option>
            <option>Electrician</option>
            <option>Plumber</option>
            <option>Carpenter</option>
            <option>Painter</option>
            <option>Tiler</option>
            <option>Welder</option>
            <option>Tailor</option>
            <option>Fashion designer</option>
            <option>Barber</option>
            <option>Hair stylist</option>
            <option>Makeup artist</option>
            <option>Caterer</option>
            <option>Photographer</option>
            <option>Graphic designer</option>
            <option>Mechanic</option>
            <option>Electronics technician</option>
            <option>Cleaner</option>
            <option>Transport service</option>
            <option>Retailer</option>
            <option>Wholesaler</option>
            <option>Consultant</option>
            <option>Other</option>
          </select>

          <label class="ac-label" for="ac-category">Business category *</label>
          <select class="ac-field" id="ac-category">
            <option value="">Choose a category</option>
            <option value="Shopping & Retail">Shopping & Retail</option>
            <option value="Food & Restaurants">Food & Restaurants</option>
            <option value="Fashion & Beauty">Fashion & Beauty</option>
            <option value="Construction & Building">Construction & Building</option>
            <option value="Home Services">Home Services</option>
            <option value="Professional Services">Professional Services</option>
            <option value="Automotive">Automotive</option>
            <option value="Electronics & Technology">Electronics & Technology</option>
            <option value="Health & Wellness">Health & Wellness</option>
            <option value="Education & Training">Education & Training</option>
            <option value="Transport & Logistics">Transport & Logistics</option>
            <option value="Hospitality & Accommodation">Hospitality & Accommodation</option>
            <option value="Events & Entertainment">Events & Entertainment</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Other Services">Other Services</option>
          </select>

          <div class="ac-section-title">LOCATION DETAILS</div>

          <label class="ac-label" for="ac-country">Country *</label>
          <select class="ac-field" id="ac-country">
            <option value="">Choose country</option>
            <option>Nigeria</option>
            <option>Ghana</option>
            <option>South Africa</option>
            <option>Kenya</option>
            <option>Uganda</option>
            <option>Tanzania</option>
            <option>Rwanda</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
            <option>Italy</option>
            <option>Germany</option>
            <option>France</option>
            <option>Spain</option>
            <option>Netherlands</option>
            <option>United Arab Emirates</option>
            <option>Saudi Arabia</option>
            <option>India</option>
            <option>China</option>
            <option>Australia</option>
            <option>Other</option>
          </select>

          <label class="ac-label" for="ac-state">State, region or province *</label>
          <select class="ac-field" id="ac-state">
            <option value="">Choose country first</option>
          </select>
          <input
            class="ac-field ac-hidden"
            id="ac-state-other"
            type="text"
            placeholder="Enter state, region or province"
          >

          <div class="ac-grid">
            <div>
              <label class="ac-label" for="ac-district">District or LGA *</label>
              <input
                class="ac-field"
                id="ac-district"
                type="text"
                placeholder="District / LGA"
              >
            </div>

            <div>
              <label class="ac-label" for="ac-town">Town or city *</label>
              <input
                class="ac-field"
                id="ac-town"
                type="text"
                placeholder="Town or city"
              >
            </div>
          </div>

          <label class="ac-label" for="ac-area">Area or neighborhood *</label>
          <input
            class="ac-field"
            id="ac-area"
            type="text"
            placeholder="e.g. Gwarinpa, Wuse, Ikeja"
          >

          <div class="ac-section-title">CONTACT DETAILS</div>

          <label class="ac-label" for="ac-phone">Contact phone number *</label>
          <input
            class="ac-field"
            id="ac-phone"
            type="tel"
            placeholder="Include country code"
            autocomplete="tel"
          >

          <label class="ac-label" for="ac-whatsapp">WhatsApp number</label>
          <input
            class="ac-field"
            id="ac-whatsapp"
            type="tel"
            placeholder="Include country code if different"
          >

        </div>

        <div id="ac-login-fields">

          <label class="ac-label" for="ac-email">Email address</label>
          <input
            class="ac-field"
            id="ac-email"
            type="email"
            placeholder="Email address"
            autocomplete="email"
            required
          >

          <label class="ac-label" for="ac-password">Password</label>
          <input
            class="ac-field"
            id="ac-password"
            type="password"
            placeholder="Password"
            autocomplete="current-password"
            minlength="6"
            required
          >

        </div>

        <div id="ac-register-email-fields" class="ac-hidden">

          <label class="ac-label" for="ac-register-email">Email address *</label>
          <input
            class="ac-field"
            id="ac-register-email"
            type="email"
            placeholder="Your email address"
            autocomplete="email"
          >

          <label class="ac-label" for="ac-register-password">Create password *</label>
          <input
            class="ac-field"
            id="ac-register-password"
            type="password"
            placeholder="At least 6 characters"
            autocomplete="new-password"
            minlength="6"
          >

          <label class="ac-label" for="ac-confirm-password">Confirm password *</label>
          <input
            class="ac-field"
            id="ac-confirm-password"
            type="password"
            placeholder="Enter your password again"
            autocomplete="new-password"
            minlength="6"
          >

        </div>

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

const nigeriaStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi",
  "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun",
  "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara"
];

const italyRegions = [
  "Abruzzo", "Aosta Valley", "Apulia", "Basilicata",
  "Calabria", "Campania", "Emilia-Romagna",
  "Friuli-Venezia Giulia", "Lazio", "Liguria",
  "Lombardy", "Marche", "Molise", "Piedmont",
  "Sardinia", "Sicily", "Trentino-South Tyrol",
  "Tuscany", "Umbria", "Veneto"
];

const usaStates = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California",
  "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa",
  "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
  "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma",
  "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
  "Virginia", "Washington", "West Virginia", "Wisconsin",
  "Wyoming", "District of Columbia"
];

const canadaProvinces = [
  "Alberta", "British Columbia", "Manitoba", "New Brunswick",
  "Newfoundland and Labrador", "Nova Scotia", "Ontario",
  "Prince Edward Island", "Quebec", "Saskatchewan",
  "Northwest Territories", "Nunavut", "Yukon"
];

const ukRegions = [
  "England", "Scotland", "Wales", "Northern Ireland"
];

const ghanaRegions = [
  "Ahafo", "Ashanti", "Bono", "Bono East", "Central",
  "Eastern", "Greater Accra", "North East", "Northern",
  "Oti", "Savannah", "Upper East", "Upper West",
  "Volta", "Western", "Western North"
];

const southAfricaProvinces = [
  "Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal",
  "Limpopo", "Mpumalanga", "Northern Cape",
  "North West", "Western Cape"
];

const regionLists = {
  Nigeria: nigeriaStates,
  Italy: italyRegions,
  "United States": usaStates,
  Canada: canadaProvinces,
  "United Kingdom": ukRegions,
  Ghana: ghanaRegions,
  "South Africa": southAfricaProvinces
};

function revealApp() {
  document.documentElement.classList.remove("ac-auth-pending");
  screen.remove();
}

function setStatus(message) {
  $("ac-status").textContent = message || "";
}

function showAccount(nextMode) {
  mode = nextMode;

  $("ac-welcome").classList.add("ac-hidden");
  $("ac-account").classList.remove("ac-hidden");

  const registering = mode === "register";

  $("ac-register-fields").classList.toggle("ac-hidden", !registering);
  $("ac-register-email-fields").classList.toggle("ac-hidden", !registering);
  $("ac-login-fields").classList.toggle("ac-hidden", registering);

  $("ac-heading").textContent =
    registering ? "Create your account" : "Sign in";

  $("ac-mode-label").textContent =
    registering ? "JOIN YOUR COMMUNITY" : "WELCOME BACK";

  $("ac-description").textContent =
    registering
      ? "Create your Area Connect account and introduce your business or service."
      : "Sign in to continue to Area Connect.";

  $("ac-submit").textContent =
    registering ? "Create account" : "Sign in";

  $("ac-switch").textContent =
    registering
      ? "Already have an account? Sign in"
      : "New to Area Connect? Create an account";

  $("ac-password").autocomplete = "current-password";

  setStatus("");
}

function updateStateOptions() {
  const country = $("ac-country").value;
  const stateSelect = $("ac-state");
  const stateOther = $("ac-state-other");

  const regions = regionLists[country];

  stateSelect.innerHTML = "";

  if (regions) {
    stateSelect.classList.remove("ac-hidden");
    stateOther.classList.add("ac-hidden");

    stateSelect.add(new Option("Choose state or region", ""));

    regions.forEach(region => {
      stateSelect.add(new Option(region, region));
    });

    stateSelect.required = true;
    stateOther.required = false;
    stateOther.value = "";
  } else {
    stateSelect.classList.add("ac-hidden");
    stateSelect.required = false;

    stateOther.classList.remove("ac-hidden");
    stateOther.required = true;
    stateOther.placeholder =
      country
        ? "Enter state, region or province"
        : "Choose country first";
  }
}

$("ac-country").addEventListener("change", updateStateOptions);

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
  showAccount(mode === "login" ? "register" : "login");
});

$("ac-back").addEventListener("click", () => {
  $("ac-account").classList.add("ac-hidden");
  $("ac-welcome").classList.remove("ac-hidden");
  setStatus("");
});

function cleanPhone(value) {
  return value.trim().replace(/[^\d+]/g, "");
}

function getRegistrationDetails() {
  const country = $("ac-country").value;
  const state = $("ac-state").classList.contains("ac-hidden")
    ? $("ac-state-other").value.trim()
    : $("ac-state").value;

  const details = {
    full_name: $("ac-name").value.trim(),
    user_name: $("ac-username").value.trim().toLowerCase(),
    business_type: $("ac-account-type").value,
    business_name: $("ac-business-name").value.trim(),
    business_description: $("ac-description-field").value.trim(),
    profession: $("ac-profession").value,
    categories: [$("ac-category").value],
    country,
    state,
    region: state,
    district: $("ac-district").value.trim(),
    towns: $("ac-town").value.trim(),
    area_name: $("ac-area").value.trim(),
    outside_number: cleanPhone($("ac-phone").value),
    whatsapp_number: cleanPhone($("ac-whatsapp").value)
  };

  return details;
}

function validateRegistration(details) {
  const required = [
    ["Full name", details.full_name],
    ["Username", details.user_name],
    ["Account type", details.business_type],
    ["Business or professional name", details.business_name],
    ["Business description", details.business_description],
    ["Profession", details.profession],
    ["Business category", details.categories[0]],
    ["Country", details.country],
    ["State, region or province", details.state],
    ["District or LGA", details.district],
    ["Town or city", details.towns],
    ["Area or neighborhood", details.area_name],
    ["Contact phone number", details.outside_number]
  ];

  for (const [label, value] of required) {
    if (!value) {
      throw new Error(`Please complete: ${label}.`);
    }
  }

  if (!/^[a-z0-9_]{3,30}$/.test(details.user_name)) {
    throw new Error(
      "Username must be 3–30 characters and use only letters, numbers, or underscores."
    );
  }

  if (details.business_description.length < 10) {
    throw new Error(
      "Please provide a little more detail about your business or service."
    );
  }

  if (details.outside_number.length < 7) {
    throw new Error("Please enter a valid contact phone number.");
  }

  return true;
}

function profileRecord(user, details) {
  return {
    id: user.id,
    full_name: details.full_name,
    user_name: details.user_name,
    business_name: details.business_name,
    business_type: details.business_type,
    business_description: details.business_description,
    profession: details.profession,
    categories: details.categories,
    country: details.country,
    state: details.state,
    region: details.region,
    district: details.district,
    towns: details.towns,
    area_name: details.area_name,
    normalized_area_name: details.area_name.toLowerCase().trim(),
    outside_number: details.outside_number,
    profile_complete: true,
    updated_at: new Date().toISOString()
  };
}

async function saveProfile(user, details) {
  const record = profileRecord(user, details);

  const { error } = await supabase
    .from("profiles")
    .upsert(record, { onConflict: "id" });

  if (error) {
    console.error("Area Connect profile save:", error);
    throw error;
  }
}

async function completeProfileFromMetadata(user) {
  const metadata = user?.user_metadata || {};

  if (
    !metadata.full_name ||
    !metadata.user_name ||
    !metadata.business_name
  ) {
    return;
  }

  const details = {
    full_name: metadata.full_name,
    user_name: metadata.user_name,
    business_type: metadata.business_type,
    business_name: metadata.business_name,
    business_description: metadata.business_description,
    profession: metadata.profession,
    categories: metadata.categories || [],
    country: metadata.country,
    state: metadata.state,
    region: metadata.region,
    district: metadata.district,
    towns: metadata.towns,
    area_name: metadata.area_name,
    outside_number: metadata.outside_number
  };

  try {
    await saveProfile(user, details);
  } catch (error) {
    console.error("Profile setup needs attention:", error);
    setStatus(
      "You are signed in, but your profile details could not be saved to the profiles table. Please check the Supabase profiles permissions."
    );
  }
}

// SIGN OUT
// This clears the saved login session, not the user's account or profile.
const signOutButton = document.getElementById("ac-sign-out");

if (signOutButton) {
  signOutButton.addEventListener("click", async () => {
    signOutButton.disabled = true;

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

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

  try {
    if (mode === "register") {
      const details = getRegistrationDetails();
      validateRegistration(details);

      const email = $("ac-register-email").value.trim();
      const password = $("ac-register-password").value;
      const confirmPassword = $("ac-confirm-password").value;

      if (!email) {
        throw new Error("Please enter your email address.");
      }

      if (password.length < 6) {
        throw new Error("Your password must contain at least 6 characters.");
      }

      if (password !== confirmPassword) {
        throw new Error("Your passwords do not match.");
      }

      setStatus("Creating your Area Connect account…");
      button.textContent = "Creating account…";

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            ...details,
            whatsapp_number: details.whatsapp_number
          }
        }
      });

      if (error) throw error;

      if (data.user && data.session) {
        setStatus("Saving your profile details…");

        try {
          await saveProfile(data.user, details);
        } catch (profileError) {
          console.error("Profile save error:", profileError);

          setStatus(
            "Your login was created, but your profile could not be saved. Supabase permissions or table columns need checking."
          );
          return;
        }

        setStatus("Your account is ready. Opening Area Connect…");
        revealApp();

      } else {
        setStatus(
          "Your account was created. Check your email for the confirmation link. After confirming, sign in to finish setting up your profile."
        );

        $("ac-email").value = email;
        showAccount("login");
        setStatus(
          "Your account was created. Check your email for the confirmation link, then sign in."
        );
      }

    } else {
      const email = $("ac-email").value.trim();
      const password = $("ac-password").value;

      setStatus("Signing you in…");
      button.textContent = "Signing in…";

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      if (data.user) {
        await completeProfileFromMetadata(data.user);
      }

      setStatus("Signed in. Opening Area Connect…");
      revealApp();
    }

  } catch (error) {
    setStatus(
      error?.message ||
      "We could not complete that request. Please try again."
    );

  } finally {
    button.disabled = false;
    button.textContent =
      mode === "register" ? "Create account" : "Sign in";
  }
});

supabase.auth.getSession()
  .then(async ({ data, error }) => {
    if (error) {
      setStatus(
        "We could not verify your session. Please sign in again. " +
        error.message
      );
      return;
    }

    if (data.session) {
      await completeProfileFromMetadata(data.session.user);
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
      setStatus(
        "Please review the information and continue to your account."
      );
    }
  })
  .catch(error => {
    setStatus(
      "Authentication could not start: " +
      (error?.message || "Please try again.")
    );
  });

supabase.auth.onAuthStateChange(async (event, session) => {
  if (event === "SIGNED_OUT") {
    document.documentElement.classList.add("ac-auth-pending");

    if (!document.body.contains(screen)) {
      document.body.appendChild(screen);
    }

    showAccount("login");
    return;
  }

  if (event === "SIGNED_IN" && session?.user) {
    await completeProfileFromMetadata(session.user);
  }
});
