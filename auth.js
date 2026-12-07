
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
html.ac-auth-pending body { background:#071321 !important; }
html.ac-auth-pending .app-shell { visibility:hidden !important; }
#ac-auth-screen {
  position:fixed; inset:0; z-index:2147483000; overflow-y:auto;
  -webkit-overflow-scrolling:touch; display:flex; align-items:flex-start;
  justify-content:center;
  padding:max(22px,env(safe-area-inset-top)) 16px max(28px,env(safe-area-inset-bottom));
  background:radial-gradient(circle at 15% 10%,#153c50 0,transparent 38%),
    linear-gradient(145deg,#071321,#0b2535 58%,#102f3b);
  color:#f5f8fb; font-family:system-ui,-apple-system,Segoe UI,sans-serif;
}
#ac-auth-screen * { box-sizing:border-box; }
.ac-card {
  width:100%; max-width:480px; margin:auto 0; padding:25px;
  border:1px solid #29495a; border-radius:22px;
  background:rgba(9,25,39,.97); box-shadow:0 24px 80px #0008;
}
.ac-brand { display:flex; align-items:center; gap:11px; margin-bottom:24px; font-weight:750; }
.ac-mark {
  width:38px; height:38px; border-radius:50%; display:grid; place-items:center;
  background:linear-gradient(135deg,#31b8b0,#2878a6); font-size:20px; font-weight:800;
}
.ac-kicker { color:#68c9c3; font-size:11px; letter-spacing:1.7px; font-weight:800; }
.ac-card h1 { font-size:27px; line-height:1.18; margin:9px 0 12px; }
.ac-copy { color:#b8c7d2; line-height:1.6; font-size:14px; }
.ac-points { display:grid; gap:10px; margin:20px 0; }
.ac-point { padding:12px 14px; border:1px solid #294454; border-radius:12px; color:#dce7ee; font-size:13px; }
.ac-panel { margin:10px 0; border:1px solid #294454; border-radius:12px; overflow:hidden; }
.ac-panel summary { cursor:pointer; padding:13px 14px; font-weight:650; }
.ac-panel p { padding:0 14px 14px; margin:0; color:#b8c7d2; font-size:13px; line-height:1.55; }
.ac-agree { display:flex; gap:10px; align-items:flex-start; margin:17px 0; color:#dce7ee; font-size:13px; line-height:1.45; }
.ac-agree input { width:18px; height:18px; accent-color:#32aaa4; flex:none; }
.ac-field {
  display:block; width:100%; min-width:0; margin:7px 0; padding:13px 14px;
  border:1px solid #365466; border-radius:10px; background:#0d2030;
  color:#fff; font:inherit; outline:none;
}
.ac-field::placeholder { color:#91a9ba; }
.ac-field:focus { border-color:#54c6be; box-shadow:0 0 0 2px #54c6be22; }
.ac-field option { background:#0d2030; color:white; }
.ac-label { display:block; margin:13px 0 3px; color:#b8d0df; font-size:12px; font-weight:700; }
.ac-section-title {
  margin:23px 0 7px; padding-bottom:8px; border-bottom:1px solid #294454;
  color:#70d0c9; font-size:13px; font-weight:800; letter-spacing:.7px;
}
.ac-btn {
  width:100%; border:0; border-radius:11px; padding:14px 16px; margin-top:12px;
  background:linear-gradient(100deg,#168f91,#2677a7);
  color:white; font-weight:750; font-size:15px; cursor:pointer;
}
.ac-btn:disabled { opacity:.55; cursor:wait; }
.ac-link { display:block; width:100%; border:0; background:none; color:#7bd5d0; padding:14px 5px 0; font:inherit; cursor:pointer; }
.ac-status { min-height:22px; margin:12px 0 0; color:#ffd28a; font-size:13px; line-height:1.45; }
.ac-hidden { display:none !important; }
@media(max-width:380px) {
  .ac-card { padding:19px; }
  .ac-grid { grid-template-columns:1fr !important; }
}`;
document.head.appendChild(style);

const screen = document.createElement("div");
screen.id = "ac-auth-screen";

screen.innerHTML = `
<main class="ac-card">
  <div class="ac-brand"><span class="ac-mark">A</span><span>AREA CONNECT</span></div>

  <section id="ac-welcome" class="ac-hidden">
    <div class="ac-kicker">YOUR AREA. YOUR CONNECTIONS.</div>
    <h1>Welcome to Area Connect</h1>
    <p class="ac-copy">Discover businesses and services around you, find useful local information, explore events, and connect with people in your community.</p>
    <div class="ac-points">
      <div class="ac-point">⌖ &nbsp; Discover nearby businesses, professionals, and services.</div>
      <div class="ac-point">◎ &nbsp; Explore local updates, activities, and events.</div>
      <div class="ac-point">✉ &nbsp; Connect and make enquiries directly.</div>
    </div>
    <details class="ac-panel"><summary>About Area Connect</summary><p>Area Connect is a location-based community and services platform. It helps people discover what is available around selected areas and helps businesses and service providers become easier to find.</p></details>
    <details class="ac-panel"><summary>Terms of Service</summary><p>Use Area Connect lawfully and respectfully. Information and listings should be accurate. Do not post misleading, harmful, unlawful, or abusive content. Users are responsible for their interactions, enquiries, transactions, and the information they share.</p></details>
    <details class="ac-panel"><summary>Privacy Policy</summary><p>Account details and information you provide are used to operate your account and platform features. Location and profile information may help display relevant local content. Manage available profile visibility and contact preferences in settings.</p></details>
    <label class="ac-agree"><input id="ac-consent" type="checkbox"><span>I have read and agree to the Terms of Service and Privacy Policy.</span></label>
    <button class="ac-btn" id="ac-continue" disabled>Agree and continue</button>
  </section>

  <section id="ac-account">
    <div class="ac-kicker" id="ac-mode-label">WELCOME BACK</div>
    <h1 id="ac-heading">Sign in</h1>
    <p class="ac-copy" id="ac-description">Sign in to continue to Area Connect.</p>

    <form id="ac-form" novalidate>
      <div id="ac-register-fields" class="ac-hidden">
        <div class="ac-section-title">PERSONAL ACCOUNT DETAILS</div>
        <label class="ac-label" for="ac-name">Full name *</label>
        <input class="ac-field" id="ac-name" type="text" placeholder="Your full name" autocomplete="name">
        <label class="ac-label" for="ac-username">Username *</label>
        <input class="ac-field" id="ac-username" type="text" placeholder="Choose a username" autocomplete="username" minlength="3" maxlength="30">

        <div class="ac-section-title">BUSINESS OR PROFESSIONAL DETAILS</div>
        <label class="ac-label" for="ac-account-type">Account type (optional)</label>
        <select class="ac-field" id="ac-account-type">
          <option value="">Choose account type</option>
          <option value="Shop">Shop — I sell products</option>
          <option value="Office">Office — I represent a business or organization</option>
          <option value="Individual Service">Individual Service — I provide a service</option>
        </select>
        <label class="ac-label" for="ac-business-name">Business or professional name (optional)</label>
        <input class="ac-field" id="ac-business-name" type="text" placeholder="Business or professional name">
        <label class="ac-label" for="ac-description-field">Business or service description (optional)</label>
        <textarea class="ac-field" id="ac-description-field" rows="3" maxlength="500" placeholder="Briefly describe what you offer"></textarea>
        <label class="ac-label" for="ac-profession">Profession or service (optional)</label>
        <select class="ac-field" id="ac-profession">
          <option value="">Choose your profession</option>
          <option>POP installer</option><option>Builder</option><option>Architect</option>
          <option>Electrician</option><option>Plumber</option><option>Carpenter</option>
          <option>Painter</option><option>Tiler</option><option>Welder</option>
          <option>Tailor</option><option>Fashion designer</option><option>Barber</option>
          <option>Hair stylist</option><option>Makeup artist</option><option>Caterer</option>
          <option>Photographer</option><option>Graphic designer</option><option>Mechanic</option>
          <option>Electronics technician</option><option>Cleaner</option>
          <option>Transport service</option><option>Retailer</option><option>Wholesaler</option>
          <option>Consultant</option><option>Other</option>
        </select>
        <label class="ac-label" for="ac-category">Business category (optional)</label>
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
          <option>Australia</option><option>Canada</option><option>China</option>
          <option>France</option><option>Germany</option><option>Ghana</option>
          <option>India</option><option>Italy</option><option>Kenya</option>
          <option>Netherlands</option><option>Nigeria</option><option>Other</option>
          <option>Rwanda</option><option>Saudi Arabia</option><option>South Africa</option>
          <option>Spain</option><option>Tanzania</option><option>Uganda</option>
          <option>United Arab Emirates</option><option>United Kingdom</option><option>United States</option>
        </select>
        <label class="ac-label" for="ac-state">State, region or province *</label>
        <select class="ac-field" id="ac-state"><option value="">Choose country first</option></select>
        <input class="ac-field ac-hidden" id="ac-state-other" type="text" placeholder="Enter state, region or province">

        <div class="ac-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:0 9px">
          <div><label class="ac-label" for="ac-district">District or LGA (optional)</label><input class="ac-field" id="ac-district" type="text" placeholder="District / LGA"></div>
          <div><label class="ac-label" for="ac-town">Town or city (optional)</label><input class="ac-field" id="ac-town" type="text" placeholder="Town or city"></div>
        </div>
        <label class="ac-label" for="ac-area">Area or neighborhood (optional)</label>
        <input class="ac-field" id="ac-area" type="text" placeholder="e.g. Mararaba, New City">

        <div class="ac-section-title">CONTACT DETAILS</div>
        <label class="ac-label" for="ac-phone">Contact phone number (optional)</label>
        <input class="ac-field" id="ac-phone" type="tel" inputmode="numeric" placeholder="Enter phone number — country code added automatically" autocomplete="tel">
        <label class="ac-label" for="ac-whatsapp">WhatsApp number (optional)</label>
        <input class="ac-field" id="ac-whatsapp" type="tel" inputmode="numeric" placeholder="WhatsApp number if different">
      </div>

      <div id="ac-login-fields">
        <label class="ac-label" for="ac-email">Email address</label>
        <input class="ac-field" id="ac-email" type="email" placeholder="Email address" autocomplete="email">
        <label class="ac-label" for="ac-password">Password</label>
        <input class="ac-field" id="ac-password" type="password" placeholder="Password" autocomplete="current-password" minlength="6">
      </div>

      <div id="ac-register-email-fields" class="ac-hidden">
        <label class="ac-label" for="ac-register-email">Email address *</label>
        <input class="ac-field" id="ac-register-email" type="email" placeholder="Your email address" autocomplete="email">
        <label class="ac-label" for="ac-register-password">Create password *</label>
        <input class="ac-field" id="ac-register-password" type="password" placeholder="At least 6 characters" autocomplete="new-password" minlength="6">
        <label class="ac-label" for="ac-confirm-password">Confirm password *</label>
        <input class="ac-field" id="ac-confirm-password" type="password" placeholder="Enter your password again" autocomplete="new-password" minlength="6">
      </div>

      <button class="ac-btn" id="ac-submit" type="submit">Sign in</button>
    </form>
    <button class="ac-link" id="ac-switch" type="button">New to Area Connect? Create an account</button>
    <button class="ac-link" id="ac-back" type="button">Back to welcome</button>
  </section>
  <p class="ac-status" id="ac-status" role="status" aria-live="polite">Checking your account…</p>
</main>`;

document.body.appendChild(screen);
const $ = id => document.getElementById(id);

let mode = "login";
let currentUser = null;
let currentProfile = null;

const nigeriaStates = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
  "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT","Gombe","Imo",
  "Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa",
  "Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"
];
const regionLists = {
  Nigeria:nigeriaStates,
  Italy:["Abruzzo","Aosta Valley","Apulia","Basilicata","Calabria","Campania","Emilia-Romagna","Friuli-Venezia Giulia","Lazio","Liguria","Lombardy","Marche","Molise","Piedmont","Sardinia","Sicily","Trentino-South Tyrol","Tuscany","Umbria","Veneto"],
  "United States":["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming","District of Columbia"],
  Canada:["Alberta","British Columbia","Manitoba","New Brunswick","Newfoundland and Labrador","Northwest Territories","Nova Scotia","Nunavut","Ontario","Prince Edward Island","Quebec","Saskatchewan","Yukon"],
  "United Kingdom":["England","Northern Ireland","Scotland","Wales"],
  Ghana:["Ahafo","Ashanti","Bono","Bono East","Central","Eastern","Greater Accra","North East","Northern","Oti","Savannah","Upper East","Upper West","Volta","Western","Western North"],
  "South Africa":["Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo","Mpumalanga","North West","Northern Cape","Western Cape"]
};
const dialCodes = {
  Australia:"+61",Canada:"+1",China:"+86",France:"+33",Germany:"+49",Ghana:"+233",
  India:"+91",Italy:"+39",Kenya:"+254",Netherlands:"+31",Nigeria:"+234",Rwanda:"+250",
  "Saudi Arabia":"+966","South Africa":"+27",Spain:"+34",Tanzania:"+255",Uganda:"+256",
  "United Arab Emirates":"+971","United Kingdom":"+44","United States":"+1"
};

function status(message) { $("ac-status").textContent = message || ""; }

function showAccount(nextMode) {
  mode = nextMode;
  $("ac-welcome").classList.add("ac-hidden");
  $("ac-account").classList.remove("ac-hidden");
  const registering = mode === "register";
  $("ac-register-fields").classList.toggle("ac-hidden",!registering);
  $("ac-register-email-fields").classList.toggle("ac-hidden",!registering);
  $("ac-login-fields").classList.toggle("ac-hidden",registering);
  $("ac-heading").textContent = registering ? "Create your account" : "Sign in";
  $("ac-mode-label").textContent = registering ? "JOIN YOUR COMMUNITY" : "WELCOME BACK";
  $("ac-description").textContent = registering
    ? "Create your Area Connect account. You can add business details now or later."
    : "Sign in to continue to Area Connect.";
  $("ac-submit").textContent = registering ? "Create account" : "Sign in";
  $("ac-switch").textContent = registering
    ? "Already have an account? Sign in"
    : "New to Area Connect? Create an account";
  status("");
}

function showWelcome() {
  $("ac-account").classList.add("ac-hidden");
  $("ac-welcome").classList.remove("ac-hidden");
  status("");
}

function revealApp() {
  document.documentElement.classList.remove("ac-auth-pending");
  screen.remove();
}

function updateStateOptions() {
  const country = $("ac-country").value;
  const select = $("ac-state");
  const other = $("ac-state-other");
  select.innerHTML = "";
  if (regionLists[country]) {
    select.classList.remove("ac-hidden");
    other.classList.add("ac-hidden");
    select.add(new Option("Choose state or region",""));
    regionLists[country].forEach(v => select.add(new Option(v,v)));
  } else {
    select.classList.add("ac-hidden");
    other.classList.remove("ac-hidden");
    other.placeholder = country ? "Enter state, region or province" : "Choose country first";
  }
}
$("ac-country").addEventListener("change",updateStateOptions);

$("ac-switch").addEventListener("click",() => showAccount(mode === "login" ? "register" : "login"));
$("ac-back").addEventListener("click",showWelcome);
$("ac-consent").addEventListener("change",e => $("ac-continue").disabled = !e.target.checked);
$("ac-continue").addEventListener("click",() => {
  if (!$("ac-consent").checked) return;
  try { localStorage.setItem("areaConnectWelcomeAccepted","true"); } catch {}
  showAccount("register");
});

function cleanPhone(value,country) {
  let digits = String(value || "").replace(/\D/g,"");
  if (!digits) return "";
  const code = dialCodes[country] || "";
  const codeDigits = code.replace(/\D/g,"");
  if (codeDigits && digits.startsWith(codeDigits)) return "+" + digits;
  if (digits.startsWith("0")) digits = digits.slice(1);
  return code ? code + digits : "+" + digits;
}

function getRegistrationDetails() {
  const country = $("ac-country").value;
  const state = $("ac-state").classList.contains("ac-hidden")
    ? $("ac-state-other").value.trim()
    : $("ac-state").value;
  return {
    full_name:$("ac-name").value.trim(),
    user_name:$("ac-username").value.trim().toLowerCase(),
    business_type:$("ac-account-type").value,
    business_name:$("ac-business-name").value.trim(),
    business_description:$("ac-description-field").value.trim(),
    profession:$("ac-profession").value,
    categories:$("ac-category").value ? [$("ac-category").value] : [],
    country,state,region:state,
    district:$("ac-district").value.trim(),
    towns:$("ac-town").value.trim(),
    area_name:$("ac-area").value.trim(),
    outside_number:cleanPhone($("ac-phone").value,country),
    whatsapp_number:cleanPhone($("ac-whatsapp").value,country)
  };
}

function validateRegistration(d) {
  if (!d.full_name) throw new Error("Please enter your full name.");
  if (!/^[a-z0-9_]{3,30}$/.test(d.user_name)) {
    throw new Error("Username must be 3–30 characters and use only letters, numbers, or underscores.");
  }
  if (!d.country) throw new Error("Please choose your country.");
  if (!d.state) throw new Error("Please choose or enter your state or region.");
}

function profileRecord(user,d) {
  return {
    id:user.id,
    full_name:d.full_name,
    username:d.user_name,
    business_name:d.business_name || null,
    business_type:d.business_type || null,
    business_description:d.business_description || null,
    profession_categories:d.profession ? [d.profession] : [],
    categories:d.categories || [],
    country:d.country || null,
    state_region:d.state || null,
    district_lga:d.district || null,
    town_city:d.towns || null,
    area_name:d.area_name || null,
    normalized_area_name:(d.area_name || "").toLowerCase().trim(),
    whatsapp_number:d.whatsapp_number || null,
    profile_completed:true,
    updated_at:new Date().toISOString()
  };
}

async function saveProfile(user,d) {
  const {error} = await supabase.from("profiles")
    .upsert(profileRecord(user,d),{onConflict:"id"});
  if (error) throw error;
}

function detailsFromMetadata(user) {
  const m = user?.user_metadata || {};
  return {
    full_name:m.full_name || "",
    user_name:m.user_name || m.username || "",
    business_type:m.business_type || "",
    business_name:m.business_name || "",
    business_description:m.business_description || "",
    profession:Array.isArray(m.profession_categories) ? m.profession_categories[0] || "" : (m.profession || ""),
    categories:Array.isArray(m.categories) ? m.categories : [],
    country:m.country || "",
    state:m.state || m.state_region || "",
    region:m.region || m.state || m.state_region || "",
    district:m.district || m.district_lga || "",
    towns:m.towns || m.town_city || "",
    area_name:m.area_name || "",
    outside_number:m.outside_number || m.whatsapp_number || "",
    whatsapp_number:m.whatsapp_number || ""
  };
}

async function loadProfile(user) {
  currentUser = user;
  let {data,error} = await supabase.from("profiles")
    .select("*").eq("id",user.id).maybeSingle();

  if (error) {
    console.error("Area Connect profile read error:",error);
    throw new Error("You are signed in, but Area Connect could not read your profile: " + error.message);
  }

  if (!data) {
    const metadata = detailsFromMetadata(user);
    if (metadata.full_name && metadata.user_name) {
      await saveProfile(user,metadata);
      const result = await supabase.from("profiles")
        .select("*").eq("id",user.id).maybeSingle();
      if (result.error) throw result.error;
      data = result.data;
    }
  }

  currentProfile = data ? {
    ...data,
    user_name:data.username || "",
    profession:Array.isArray(data.profession_categories) ? data.profession_categories[0] || "" : "",
    state:data.state_region || "",
    region:data.state_region || "",
    district:data.district_lga || "",
    towns:data.town_city || "",
    outside_number:data.whatsapp_number || "",
    whatsapp_number:data.whatsapp_number || ""
  } : detailsFromMetadata(user);
  window.areaConnectCurrentUser = user;
  window.areaConnectCurrentProfile = currentProfile;

  // Keep the original onboarding community in the shared directory, without
  // making it the user's permanent posting destination.
  await ensureRegisteredProfileArea(currentProfile, user.id);

  renderMyProfile();

window.dispatchEvent(new CustomEvent("areaConnectProfileReady"));

return currentProfile;
}

function profileLocation(p) {
  return [p.area_name,p.town_city || p.towns,p.district_lga || p.district,p.state_region || p.state,p.country]
    .filter(Boolean).join(", ") || "Add your location in your profile details";
}

// The onboarding location seeds the shared area directory after the user is
// authenticated. This does not lock future posts to that original location.
async function ensureRegisteredProfileArea(profile, userId) {
  const fields = [
    profile?.area_name,
    profile?.town_city || profile?.towns,
    profile?.district_lga || profile?.district,
    profile?.state_region || profile?.state,
    profile?.country
  ].map(value => String(value || "").trim());

  if (fields.some(value => !value)) return;

  const normalizedName = fields.join(" ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

  const { error } = await supabase.from("areas").insert({
    area_name: fields[0],
    town_city: fields[1],
    district_lga: fields[2],
    state_region: fields[3],
    country: fields[4],
    normalized_name: normalizedName,
    created_by: userId
  });

  // A matching complete area already exists; that is the expected result
  // for users who share a community.
  if (error && error.code !== "23505") {
    console.warn("Could not add the registered location to the area directory:", error);
  }
}

function renderMyProfile() {
  const p = currentProfile;
  if (!p) return;

  const name = p.business_name || p.full_name || p.username || p.user_name || currentUser?.email || "Your Profile";
  const location = profileLocation(p);
  const nameEl = document.getElementById("profileName");
  const locationEl = document.getElementById("profileLocation");

  if (nameEl) nameEl.textContent = name;
  if (locationEl) locationEl.textContent = location;

  const initials = String(p.full_name || name).trim().split(/\s+/).slice(0,2)
    .map(part => part[0] || "").join("").toUpperCase();

  const profileInitials = document.getElementById("profileAvatarInitials");
  const bottomInitials = document.getElementById("bottomNavAvatarInitials");
  if (profileInitials) profileInitials.textContent = initials || "AC";
  if (bottomInitials) bottomInitials.textContent = initials || "AC";

  // Do not reset profile statistics or gallery content here.
  // The posts module owns those elements and reloads them from Supabase.
  // This function may run whenever the Profile page becomes active.
}

function watchProfilePage() {
  const page = document.getElementById("profilePage");
  if (!page) return;
  const observer = new MutationObserver(() => {
    if (page.classList.contains("active")) renderMyProfile();
  });
  observer.observe(page,{attributes:true,attributeFilter:["class"]});

  document.addEventListener("click",event => {
    const nav = event.target.closest('[data-page="profile"]');
    if (nav) requestAnimationFrame(renderMyProfile);
  });
}

async function refreshProfileFromMetadata(user) {
  const metadata = detailsFromMetadata(user);
  if (metadata.full_name && metadata.user_name) {
    const {data,error} = await supabase.from("profiles")
      .select("id").eq("id",user.id).maybeSingle();
    if (error) throw error;
    if (!data) await saveProfile(user,metadata);
  }
  await loadProfile(user);
}

const signOutButton = document.getElementById("ac-sign-out");
if (signOutButton) {
  signOutButton.addEventListener("click",async () => {
    signOutButton.disabled = true;
    try {
      const {error} = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      alert(error.message || "We could not sign you out.");
    } finally {
      signOutButton.disabled = false;
    }
  });
}

$("ac-form").addEventListener("submit",async event => {
  event.preventDefault();
  const button = $("ac-submit");
  button.disabled = true;

  try {
    if (mode === "register") {
      const details = getRegistrationDetails();
      validateRegistration(details);

      const email = $("ac-register-email").value.trim();
      const password = $("ac-register-password").value;
      const confirm = $("ac-confirm-password").value;
      if (!email) throw new Error("Please enter your email address.");
      if (password.length < 6) throw new Error("Your password must contain at least 6 characters.");
      if (password !== confirm) throw new Error("Your passwords do not match.");

      status("Creating your Area Connect account…");
      button.textContent = "Creating account…";

      const {data,error} = await supabase.auth.signUp({
        email,password,options:{data:{...details}}
      });
      if (error) throw error;

      if (data.user && data.session) {
        status("Saving your profile details…");
        await saveProfile(data.user,details);
        await loadProfile(data.user);
        revealApp();
      } else {
        $("ac-email").value = email;
        showAccount("login");
        status("Your account was created. Check your email for the confirmation link, then sign in.");
      }
    } else {
      const email = $("ac-email").value.trim();
      const password = $("ac-password").value;
      if (!email || !password) throw new Error("Enter your email address and password.");

      status("Signing you in…");
      button.textContent = "Signing in…";

      const {data,error} = await supabase.auth.signInWithPassword({email,password});
      if (error) throw error;

      await refreshProfileFromMetadata(data.user);
      revealApp();
    }
  } catch (error) {
    console.error("Area Connect authentication:",error);
    status(error.message || "We could not complete that request. Please try again.");
  } finally {
    button.disabled = false;
    button.textContent = mode === "register" ? "Create account" : "Sign in";
  }
});

(async function startAuthentication() {
  try {
    const {data,error} = await supabase.auth.getSession();
    if (error) throw error;

    if (data.session?.user) {
      await loadProfile(data.session.user);
      revealApp();
    } else {
      showAccount("login");
      document.documentElement.classList.remove("ac-auth-pending");
    }
    watchProfilePage();
  } catch (error) {
    console.error("Area Connect session restore:",error);
    showAccount("login");
    status(error.message || "Please sign in to continue.");
    document.documentElement.classList.remove("ac-auth-pending");
    watchProfilePage();
  }
})();

supabase.auth.onAuthStateChange((event,session) => {
  if (event === "SIGNED_OUT") {
    currentUser = null;
    currentProfile = null;
    window.areaConnectCurrentUser = null;
    window.areaConnectCurrentProfile = null;
    document.documentElement.classList.add("ac-auth-pending");
    if (!document.body.contains(screen)) document.body.appendChild(screen);
    showAccount("login");
  }
});
