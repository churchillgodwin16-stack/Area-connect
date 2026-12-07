/* =========================================
   AREA CONNECT — CONSOLIDATED JAVASCRIPT
   Original features + corrected profile/posts
========================================= */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const demo = label => `DEMO · ${label}`;

const media = {
  pop: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  tailoring: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=80",
  food: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80",
  plumbing: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80",
  salon: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
  furniture: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
  electrical: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80",
  fashion: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  building: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  phone: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
};

const artisans = [
  { id: 1, name: "BrightLine POP & Ceiling Works", skill: "POP installer · Ceiling designer", category: "Building", area: "Gwarinpa, Abuja", image: media.pop, about: "Decorative POP ceilings, lighting details and neat finishing. Demonstration artisan listing.", contact: "0800 000 0101", live: true },
  { id: 2, name: "Amina Stitch House", skill: "Fashion designer · Tailor", category: "Fashion", area: "Wuse 2, Abuja", image: media.tailoring, about: "Custom native wear, alterations and ready-to-wear fashion. Demonstration listing.", contact: "0800 000 0102", live: false },
  { id: 3, name: "ClearFlow Plumbing", skill: "Plumber · Pipe repairs", category: "Home Services", area: "Kubwa, Abuja", image: media.plumbing, about: "Domestic plumbing, bathroom fittings and maintenance. Demonstration listing.", contact: "0800 000 0103", live: true },
  { id: 4, name: "Naya Beauty Studio", skill: "Hair stylist · Makeup artist", category: "Beauty", area: "Gwarinpa, Abuja", image: media.salon, about: "Hair styling, braids and beauty appointments. Demonstration listing.", contact: "0800 000 0104", live: false },
  { id: 5, name: "Oak & Form Furniture", skill: "Furniture maker · Carpenter", category: "Furniture", area: "Jabi, Abuja", image: media.furniture, about: "Custom furniture, wardrobes, shelves and repairs. Demonstration listing.", contact: "0800 000 0105", live: true },
  { id: 6, name: "VoltCare Electricals", skill: "Electrician · Solar installer", category: "Home Services", area: "Lugbe, Abuja", image: media.electrical, about: "Electrical installation, fault tracing and solar setup. Demonstration listing.", contact: "0800 000 0106", live: true },
  { id: 7, name: "FreshBite Kitchen", skill: "Food vendor · Small chops", category: "Food", area: "Gwarinpa, Abuja", image: media.food, about: "Fresh meals, small chops and event trays. Demonstration food service.", contact: "0800 000 0107", live: false },
  { id: 8, name: "Urban Thread Boutique", skill: "Clothing shop · Fashion seller", category: "Fashion", area: "Maitama, Abuja", image: media.fashion, about: "Everyday clothing and accessories. Demonstration listing.", contact: "0800 000 0108", live: false },
  { id: 9, name: "PrimeBuild Renovations", skill: "Builder · Tiler · Painter", category: "Building", area: "Gwarinpa, Abuja", image: media.building, about: "Home renovation, tiling, painting and finishing services.", contact: "0800 000 0109", live: true },
  { id: 10, name: "PocketTech Devices", skill: "Phone shop · Accessories", category: "Electronics", area: "Utako, Abuja", image: media.phone, about: "Phones, accessories and basic device support.", contact: "0800 000 0110", live: false }
];

const explorePosts = [
  { id: 11, title: "Custom POP ceiling finish", owner: artisans[0].name, area: artisans[0].area, image: media.pop, video: false, description: "A sample of ceiling design and finishing work.", likes: 0 },
  { id: 12, title: "New season tailoring", owner: artisans[1].name, area: artisans[1].area, image: media.tailoring, video: false, description: "Demonstration post for fashion services.", likes: 0 },
  { id: 13, title: "Modern living room furniture", owner: artisans[4].name, area: artisans[4].area, image: media.furniture, video: false, description: "Custom furniture showcase.", likes: 0 },
  { id: 14, title: "Electrical installation service", owner: artisans[5].name, area: artisans[5].area, image: media.electrical, video: false, description: "Electrical and solar installation services.", likes: 0 },
  { id: 15, title: "Fresh meals for events", owner: artisans[6].name, area: artisans[6].area, image: media.food, video: false, description: "Demonstration food service.", likes: 0 },
  { id: 16, title: "Phone accessories in stock", owner: artisans[9].name, area: artisans[9].area, image: media.phone, video: false, description: "A sample product listing.", likes: 0 }
];

const ads = [
  { id: 101, title: artisans[0].name, line: "Ceiling design · neat finishing · Abuja", image: media.pop, area: artisans[0].area },
  { id: 102, title: artisans[4].name, line: "Made-to-fit furniture for your space", image: media.furniture, area: artisans[4].area },
  { id: 103, title: artisans[1].name, line: "Custom fashion and alterations", image: media.tailoring, area: artisans[1].area }
];

const localPosts = [
  { id: 201, title: "POP ceiling installation", owner: artisans[0].name, area: "Gwarinpa, Abuja", image: media.pop, video: false, description: "Ceiling work available in the area.", likes: 0 },
  { id: 202, title: "Fresh food trays", owner: artisans[6].name, area: "Gwarinpa, Abuja", image: media.food, video: false, description: "Order sample meals and event trays.", likes: 0 },
  { id: 203, title: "Home renovation service", owner: artisans[8].name, area: "Gwarinpa, Abuja", image: media.building, video: false, description: "Renovation and finishing services.", likes: 0 }
];

let profilePosts = [
  { id: 301, title: "POP ceiling project", owner: artisans[0].name, image: media.pop, video: false, area: "Gwarinpa, Abuja", description: "Completed ceiling design and finishing.", likes: 0 },
  { id: 302, title: "Work in progress", owner: artisans[0].name, image: media.building, video: false, area: "Gwarinpa, Abuja", description: "Demonstration work-in-progress post.", likes: 0 },
  { id: 303, title: "Modern ceiling details", owner: artisans[0].name, image: media.building, video: false, area: "Gwarinpa, Abuja", description: "A sample project image.", likes: 0 },
  { id: 304, title: "Interior finishing", owner: artisans[0].name, image: media.furniture, video: false, area: "Gwarinpa, Abuja", description: "Interior and finishing inspiration.", likes: 0 },
  { id: 305, title: "Tools and materials", owner: artisans[0].name, image: media.electrical, video: false, area: "Gwarinpa, Abuja", description: "Sample work-related post.", likes: 0 },
  { id: 306, title: "Customer project", owner: artisans[0].name, image: media.tailoring, video: false, area: "Gwarinpa, Abuja", description: "Demonstration post.", likes: 0 },
  { id: 307, title: "Service showcase", owner: artisans[0].name, image: media.salon, video: false, area: "Gwarinpa, Abuja", description: "Sample business service.", likes: 0 },
  { id: 308, title: "Product showcase", owner: artisans[0].name, image: media.phone, video: false, area: "Gwarinpa, Abuja", description: "Sample product image.", likes: 0 }
];

const conversations = [
  { name: "Amina Stitch House", preview: "Can you share your measurements?", avatar: "AS", messages: [["Hello, do you make custom outfits?", "mine"], ["Yes, we do. What style are you looking for?", "theirs"], ["Can you share your measurements?", "theirs"]] },
  { name: "Oak & Form Furniture", preview: "We can make it to size.", avatar: "OF", messages: [["Do you make wardrobes?", "mine"], ["Yes. We can make it to size.", "theirs"]] },
  { name: "ClearFlow Plumbing", preview: "I can come for inspection.", avatar: "CP", messages: [["I need a bathroom pipe checked.", "mine"], ["I can come for inspection.", "theirs"]] }
];

/* APP STATE */

const myBusiness = artisans[0].name;

let currentArea = "Gwarinpa, Abuja";
let selectedConversation = 0;
let selectedProfilePost = 0;
let activeCategory = "All";
let activeProfileOwner = myBusiness;
let viewingPublicProfile = false;

let profileViews = 126;
let profileEnquiries = 34;
let profilePicture = "";
let profileName = myBusiness;
let profileDescription = "Products and services available in my area.";

let findPinEnabled = true;
let findAddress = currentArea;

const businessStats = {};
artisans.forEach(a => {
  businessStats[a.name] = {
    likes: 85 + a.id * 23,
    views: 240 + a.id * 47,
    enquiries: 12 + a.id * 3
  };
});

const visibility = {
  showPosts: true,
  showPhone: false,
  showWhatsapp: false,
  showAddress: true,
  showFindGo: true,
  showReviews: true,
  accountPublic: true,
  allowMessages: true,
  allowComments: true,
  allowCalls: false
};

const likedPosts = new Set();
const savedPosts = new Set();
const postComments = {};

let fullScreenOverlay = null;
let postPreviewUrl = "";

/* GENERAL HELPERS */

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

function toast(msg) {
  const el = $("#toastMessage");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2300);
}

function imageCard(src, alt = "") {
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
}

function mediaElement(item) {
  return item.video
    ? `<video src="${esc(item.image)}" controls playsinline preload="metadata"></video>`
    : imageCard(item.image, item.title);
}

function getArtisan(name) {
  return artisans.find(a => a.name === name);
}

function getOwnerPosts(owner) {
  if (owner === myBusiness && !visibility.showPosts) return [];

  const posts = profilePosts.filter(p => p.owner === owner);
  if (posts.length) return posts;

  return explorePosts.filter(p => p.owner === owner);
}

function findPost(id) {
  return [...profilePosts, ...localPosts, ...explorePosts]
    .find(p => String(p.id) === String(id));
}

function makeDots(sel, count) {
  const el = $(sel);
  if (!el) return;

  el.innerHTML = Array.from({ length: count }, (_, i) =>
    `<span class="carousel-dot ${i === 0 ? "active" : ""}"></span>`
  ).join("");
}

function observeTrack(trackSel, dotsSel, counterSel) {
  const track = $(trackSel);
  if (!track) return;

  track.addEventListener("scroll", () => {
    const page = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));

    $$(dotsSel + " .carousel-dot").forEach((d, i) => {
      d.classList.toggle("active", i === page);
    });

    if (counterSel) {
      $(counterSel).textContent =
        `${Math.min(page + 1, ads.length)} / ${ads.length}`;
    }
  }, { passive: true });
}

/* ADS AND DISCOVERY */

function renderAds() {
  const track = $("#adsTrack");
  if (!track) return;

  track.innerHTML = ads.map(a => `
    <article class="ad-slide" data-open-ad="${a.id}" role="button" tabindex="0">
      ${imageCard(a.image, a.title)}
      <div class="media-shade"></div>
      <div class="ad-copy">
        <span class="tag">Premium Sponsored · ${esc(a.area)}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.line)}</p>
      </div>
    </article>
  `).join("");

  makeDots("#adsDots", ads.length);
  if ($("#adCounter")) $("#adCounter").textContent = `1 / ${ads.length}`;
  observeTrack("#adsTrack", "#adsDots", "#adCounter");
}

function postCard(p) {
  return `
    <article class="post-card" data-open-post="${p.id}" role="button" tabindex="0">
      ${p.video
        ? `<video src="${esc(p.image)}" muted loop playsinline preload="metadata"></video>`
        : imageCard(p.image, p.title)}
      <div class="media-shade"></div>
      <div class="post-card-content">
        <span class="post-location">${esc(p.area)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.owner)}</p>
      </div>
    </article>
  `;
}

function renderExplore() {
  const track = $("#exploreTrack");
  if (!track) return;

  track.innerHTML = explorePosts.map(postCard).join("");
  makeDots("#exploreDots", Math.ceil(explorePosts.length / 3));
  observeTrack("#exploreTrack", "#exploreDots");
}

/* MY AREA */

function renderLocal() {
  const combined = [
    ...profilePosts,
    ...localPosts,
    ...explorePosts
  ];

  const seen = new Set();

  const posts = combined.filter(p => {
    if (p.area !== currentArea) return false;

    const key = `${p.id}-${p.owner}`;
    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });

  const list = posts.length ? posts : [{
    id: 0,
    title: "No posts in this area yet",
    owner: "Area Connect",
    area: currentArea,
    image: media.building,
    description: "New posts will appear here when businesses publish.",
    empty: true
  }];

  const track = $("#localTrack");
  if (!track) return;

  track.innerHTML = list.map(p => `
    <article class="local-post"
      ${p.empty ? "" : `data-open-local="${p.id}"`}
      role="button" tabindex="0">
      ${p.video
        ? `<video src="${esc(p.image)}" muted loop playsinline preload="metadata"></video>`
        : imageCard(p.image, p.title)}
      <div class="media-shade"></div>
      <div class="local-post-content">
        <span class="local-post-location">${esc(p.area)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.owner)} · ${esc(p.description || "")}</p>
      </div>
    </article>
  `).join("");

  makeDots("#localDots", list.length);
  observeTrack("#localTrack", "#localDots");
}

/* NAVIGATION */

function goPage(name) {
  if (name === "profile" && !viewingPublicProfile) {
    activeProfileOwner = myBusiness;
  }

  $$(".page").forEach(p => p.classList.remove("active"));

  const target = $("#" + name + "Page");
  if (target) target.classList.add("active");

  $$(".nav-item").forEach(b => {
    b.classList.toggle("selected", b.dataset.page === name);
  });

  $("#profileMenu")?.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (name === "profile") renderProfile();
  if (name === "messages") renderConversations();
  if (name === "search") renderDirectory($("#directorySearchInput")?.value || "");
}

/* PROFILE */

function updateProfileStats() {
  const posts = getOwnerPosts(activeProfileOwner);
  const mine = activeProfileOwner === myBusiness;
  const stats = mine
    ? { views: profileViews, enquiries: profileEnquiries }
    : (businessStats[activeProfileOwner] || { views: 0, enquiries: 0 });

  if ($("#profilePostCount")) {
    $("#profilePostCount").textContent = posts.length;
  }

  if ($("#profileViewCount")) {
    $("#profileViewCount").textContent = stats.views;
  }

  if ($("#profileEnquiryCount")) {
    $("#profileEnquiryCount").textContent = stats.enquiries;
  }

  if ($("#galleryCount")) {
    $("#galleryCount").textContent = posts.length;
  }
}

function renderAvatar() {
  const profileImg = $("#profileAvatarImage");
  const initials = $("#profileAvatarInitials");
  const bottomImg = $("#bottomNavAvatarImage");
  const bottomInitials = $("#bottomNavAvatarInitials");

  if (viewingPublicProfile) {
    const business = getArtisan(activeProfileOwner);

    if (business && profileImg) {
      profileImg.src = business.image;
      profileImg.hidden = false;
      if (initials) initials.hidden = true;
    }
  } else if (profilePicture) {
    if (profileImg) {
      profileImg.src = profilePicture;
      profileImg.hidden = false;
    }
    if (initials) initials.hidden = true;
  } else {
    if (profileImg) profileImg.hidden = true;
    if (initials) initials.hidden = false;
  }

  if (profilePicture) {
    if (bottomImg) {
      bottomImg.src = profilePicture;
      bottomImg.hidden = false;
    }
    if (bottomInitials) bottomInitials.hidden = true;
  } else {
    if (bottomImg) bottomImg.hidden = true;
    if (bottomInitials) bottomInitials.hidden = false;
  }
}

function addCompactFindButton() {
  const summary = $(".profile-summary");
  if (!summary) return;

  let button = $("#acCompactFind");

  if (!button) {
    button = document.createElement("button");
    button.id = "acCompactFind";
    button.className = "ac-compact-find";
    button.type = "button";
    button.textContent = "📍 Find this business and location";
    summary.insertAdjacentElement("afterend", button);
  }

  const business = getArtisan(activeProfileOwner);

  const available = activeProfileOwner === myBusiness
    ? visibility.showFindGo && findPinEnabled
    : Boolean(business?.live);

  button.hidden = !available;
}

function renderProfile() {
  const owner = getArtisan(activeProfileOwner);
  const mine = activeProfileOwner === myBusiness;

  if ($("#profileName")) {
    $("#profileName").textContent = mine
      ? profileName
      : (owner?.name || activeProfileOwner);
  }

  if ($("#profileLocation")) {
    $("#profileLocation").textContent = mine
      ? (visibility.showAddress ? findAddress : "Location not displayed")
      : (owner?.area || "Location not provided");
  }

  const posts = getOwnerPosts(activeProfileOwner);

  if (!posts.length) {
    if ($("#galleryThumbnails")) {
      $("#galleryThumbnails").innerHTML = `<p>No posts available yet.</p>`;
    }

    if ($("#galleryViewer")) {
      $("#galleryViewer").innerHTML = `<p>Be the first to publish a post.</p>`;
    }

    updateProfileStats();
    renderAvatar();
    addCompactFindButton();
    return;
  }

  selectedProfilePost = Math.max(
    0,
    Math.min(selectedProfilePost, posts.length - 1)
  );

  renderGalleryThumbnails(posts);
  showProfilePost(selectedProfilePost);
  updateProfileStats();
  renderAvatar();
  addCompactFindButton();
}

function renderGalleryThumbnails(posts) {
  const gallery = $("#galleryThumbnails");
  if (!gallery) return;

  gallery.innerHTML = posts.map((p, i) => `
    <div class="gallery-thumbnail ${i === selectedProfilePost ? "active" : ""}"
      data-profile-post="${i}" role="button" tabindex="0">
      ${p.video
        ? `<video src="${esc(p.image)}" muted playsinline preload="metadata"></video>`
        : imageCard(p.image, p.title)}
      <span>${esc(p.title)}</span>
    </div>
  `).join("");
}

function showProfilePost(i) {
  const posts = getOwnerPosts(activeProfileOwner);
  if (!posts.length) return;

  selectedProfilePost = Math.max(0, Math.min(i, posts.length - 1));

  const p = posts[selectedProfilePost];

  renderGalleryThumbnails(posts);

  const viewer = $("#galleryViewer");
  if (!viewer) return;

  viewer.innerHTML = `
    <div class="media-frame">
      ${mediaElement(p)}
    </div>
    <div class="stage-caption">
      <strong>${esc(p.title)}</strong>
      <small>${esc(p.area)} · ${esc(p.description || "")}</small>
    </div>
    <button class="ac-fullscreen-trigger" id="acGalleryFullscreen" type="button">
      ⛶ Full screen
    </button>
  `;

  $("#acGalleryFullscreen").onclick = () => openFullScreen(p);
}

function openOwnerProfile(owner, post) {
  const business = getArtisan(owner);

  activeProfileOwner = business ? business.name : owner;
  viewingPublicProfile = activeProfileOwner !== myBusiness;

  const posts = getOwnerPosts(activeProfileOwner);

  if (post) {
    let index = posts.findIndex(p => p.id === post.id);

    if (index === -1) {
      const copy = { ...post, id: Date.now(), owner: activeProfileOwner };
      profilePosts.unshift(copy);
      index = 0;
    }

    selectedProfilePost = index;
  } else {
    selectedProfilePost = 0;
  }

  if (viewingPublicProfile && businessStats[activeProfileOwner]) {
    businessStats[activeProfileOwner].views++;
  } else if (!viewingPublicProfile) {
    profileViews++;
  }

  goPage("profile");
}

/* MESSAGES */

function renderConversations() {
  const list = $("#conversationList");
  if (!list) return;

  list.innerHTML = conversations.map((c, i) => `
    <div class="conversation-item ${i === selectedConversation ? "active" : ""}"
      data-conversation="${i}">
      <div class="conversation-avatar">${esc(c.avatar)}</div>
      <div class="conversation-meta">
        <strong>${esc(c.name)}</strong>
        <small>${esc(c.preview)}</small>
      </div>
    </div>
  `).join("");

  openConversation(selectedConversation);
}

function openConversation(i) {
  selectedConversation = i;
  const c = conversations[i];
  if (!c) return;

  const view = $("#conversationView");
  if (!view) return;

  view.innerHTML = `
    <div class="chat-header">
      ${esc(c.name)}
      <small style="color:#8bd8ff;font-weight:400"> · Demonstration chat</small>
    </div>
    <div class="chat-messages" id="chatMessages">
      ${c.messages.map(m => `
        <div class="chat-bubble ${m[1] === "mine" ? "mine" : ""}">
          ${esc(m[0])}
        </div>
      `).join("")}
    </div>
    <form class="chat-composer" id="chatForm">
      <input id="chatInput" placeholder="Write a message..." autocomplete="off">
      <button type="submit">➤</button>
    </form>
  `;

  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}

/* BUSINESS DIRECTORY */

function categories() {
  return [
    "All", "Building", "Fashion", "Home Services",
    "Beauty", "Furniture", "Food", "Electronics"
  ];
}

function renderDirectory(q = "") {
  const query = q.toLowerCase().trim();

  const matches = artisans.filter(a =>
    (activeCategory === "All" || a.category === activeCategory) &&
    (!query ||
      `${a.name} ${a.skill} ${a.category} ${a.area}`
        .toLowerCase().includes(query))
  );

  if ($("#categoryFilters")) {
    $("#categoryFilters").innerHTML = categories().map(c => `
      <button class="filter-chip ${activeCategory === c ? "active" : ""}"
        data-category="${esc(c)}">${esc(c)}</button>
    `).join("");
  }

  if ($("#resultsSummary")) {
    $("#resultsSummary").textContent =
      `${matches.length} demonstration listings found`;
  }

  if ($("#directoryResults")) {
    $("#directoryResults").innerHTML = matches.map(a => `
      <article class="result-item" data-artisan="${a.id}">
        ${imageCard(a.image, a.name).replace("<img", '<img class="result-image"')}
        <div class="result-details">
          <strong>${esc(a.name)}</strong>
          <p>${esc(a.skill)}</p>
          <small>${esc(a.area)} · Demonstration listing</small>
        </div>
      </article>
    `).join("") ||
      `<p class="empty-chat">No matching demonstration listing. Try another word or category.</p>`;
  }
}

function openArtisan(id) {
  const a = artisans.find(x => x.id === id);
  if (!a) return;

  openModal(`
    <span class="section-kicker">DEMONSTRATION BUSINESS PROFILE</span>
    <h2>${esc(a.name)}</h2>
    ${imageCard(a.image, a.name)}
    <p><b>${esc(a.skill)}</b><br>${esc(a.about)}</p>
    <p>Display area: <b>${esc(a.area)}</b></p>
    <p>Find &amp; Go: <b>${a.live ? "Demo location pin available" : "Not shared"}</b></p>
    <p>Contact: ${esc(a.contact)} (sample number)</p>
    <div class="modal-actions">
      <button class="primary-button" id="viewArtisanProfile">View business profile</button>
      <button class="secondary-button" id="messageArtisan">Message business</button>
      <button class="secondary-button" id="findArtisan">Find &amp; Go</button>
    </div>
  `);

  $("#viewArtisanProfile").onclick = () => {
    closeModal();
    openOwnerProfile(a.name);
  };

  $("#messageArtisan").onclick = () => {
    closeModal();
    const index = conversations.findIndex(c => c.name === a.name);
    selectedConversation = index >= 0 ? index : 0;
    goPage("messages");
    toast("Demonstration conversation opened");
  };

  $("#findArtisan").onclick = () => {
    toast("Demonstration map pin: " + a.area);
  };
}

/* POST DETAILS AND INTERACTIONS */

function openPost(id) {
  const post = findPost(id);
  if (post) openPostDetails(post);
}

function openLocalPost(id) {
  const post = findPost(id);
  if (post) openPostDetails(post);
}

function openAd(id) {
  const ad = ads.find(a => a.id === id);
  if (!ad) return;

  openPostDetails({
    id: ad.id,
    title: ad.title,
    owner: ad.title,
    area: ad.area,
    image: ad.image,
    video: false,
    description: ad.line,
    likes: 0
  });
}

function openPostDetails(post) {
  if (!post) return;

  const liked = likedPosts.has(post.id);
  const saved = savedPosts.has(post.id);
  const comments = postComments[post.id] || [];

  openModal(`
    <span class="section-kicker">${esc(post.area)} · POST</span>
    <h2>${esc(post.title)}</h2>

    <div class="post-modal-media">${mediaElement(post)}</div>

    <button class="secondary-button" id="acPostFullscreen">
      ⛶ View full screen
    </button>

    <p>${esc(post.description || "")}</p>
    <p><b>${esc(post.owner)}</b></p>

    <div class="ac-post-actions">
      <button id="acLike" class="${liked ? "active" : ""}">
        ${liked ? "♥ Liked" : "♡ Like"} (${post.likes || 0})
      </button>
      <button id="acShare">↗ Share</button>
      <button id="acSave" class="${saved ? "active" : ""}">
        ${saved ? "★ Saved" : "☆ Save"}
      </button>
    </div>

    <h3>Comments</h3>
    <div class="ac-comment-list" id="acCommentList">
      ${comments.map(c => `<div class="ac-comment">${esc(c)}</div>`).join("")}
    </div>

    ${visibility.allowComments ? `
      <label for="acCommentInput">Write a comment</label>
      <textarea id="acCommentInput"
        placeholder="Ask a question or leave a comment..."></textarea>
      <button class="primary-button" id="acAddComment">Post comment</button>
    ` : `<p>Comments are disabled for this account.</p>`}

    <div class="modal-actions" style="margin-top:15px">
      <button class="secondary-button" id="viewPostProfile">View business profile</button>
      <button class="secondary-button" id="postMessage">Message business</button>
    </div>
  `);

  $("#acPostFullscreen").onclick = () => openFullScreen(post);

  $("#acLike").onclick = () => {
    if (likedPosts.has(post.id)) {
      likedPosts.delete(post.id);
      post.likes = Math.max(0, (post.likes || 0) - 1);
    } else {
      likedPosts.add(post.id);
      post.likes = (post.likes || 0) + 1;
    }

    openPostDetails(post);
  };

  $("#acSave").onclick = () => {
    if (savedPosts.has(post.id)) {
      savedPosts.delete(post.id);
    } else {
      savedPosts.add(post.id);
    }

    openPostDetails(post);
  };

  $("#acShare").onclick = async () => {
    const shareText = `${post.title} — ${post.owner}, ${post.area}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: shareText
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          toast("Sharing was not completed");
        }
      }
    } else if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareText);
        toast("Post details copied");
      } catch {
        toast(shareText);
      }
    } else {
      toast(shareText);
    }
  };

  $("#acAddComment")?.addEventListener("click", () => {
    const input = $("#acCommentInput");
    const comment = input?.value.trim();

    if (!comment) return toast("Write a comment first");

    postComments[post.id] ||= [];
    postComments[post.id].push(comment);

    openPostDetails(post);
    toast("Comment added in this session");
  });

  $("#viewPostProfile").onclick = () => {
    closeModal();
    openOwnerProfile(post.owner, post);
  };

  $("#postMessage").onclick = () => {
    closeModal();
    const index = conversations.findIndex(c => c.name === post.owner);
    selectedConversation = index >= 0 ? index : 0;
    goPage("messages");
    toast("Demonstration conversation opened");
  };
}

/* FULL-SCREEN MEDIA */

function openFullScreen(post) {
  if (!post) return;

  closeFullScreen();

  fullScreenOverlay = document.createElement("div");
  fullScreenOverlay.className = "ac-fullscreen";

  fullScreenOverlay.innerHTML = `
    <button type="button" aria-label="Close full screen">×</button>
    ${post.video
      ? `<video src="${esc(post.image)}" controls autoplay playsinline></video>`
      : `<img src="${esc(post.image)}" alt="${esc(post.title)}">`}
  `;

  fullScreenOverlay.querySelector("button").onclick = closeFullScreen;

  fullScreenOverlay.addEventListener("click", e => {
    if (e.target === fullScreenOverlay) closeFullScreen();
  });

  document.body.appendChild(fullScreenOverlay);
}

function closeFullScreen() {
  if (!fullScreenOverlay) return;

  const video = fullScreenOverlay.querySelector("video");
  if (video) video.pause();

  fullScreenOverlay.remove();
  fullScreenOverlay = null;
}

/* MODALS AND SETTINGS */

function openModal(html) {
  const body = $("#modalBody");
  const overlay = $("#modalOverlay");

  if (!body || !overlay) return;

  body.innerHTML = html;
  overlay.classList.remove("hidden");
}

function closeModal() {
  $("#modalOverlay")?.classList.add("hidden");

  if (postPreviewUrl) {
    URL.revokeObjectURL(postPreviewUrl);
    postPreviewUrl = "";
  }
}

function setting(id, label, checked) {
  return `
    <label class="setting-row">
      <span>${esc(label)}</span>
      <input type="checkbox" id="${id}" ${checked ? "checked" : ""}>
    </label>
  `;
}

function profileAction(action) {
  $("#profileMenu")?.classList.add("hidden");

  if (action === "content") {
    viewingPublicProfile = false;
    activeProfileOwner = myBusiness;
    goPage("profile");
    return;
  }

  if (action === "post") {
    createPost();
    return;
  }

  if (action === "picture") {
    $("#profilePictureInput")?.click();
    return;
  }

  if (action === "contact") {
    openModal(`
      <h2>Contact preferences</h2>
      ${setting("allowMessages", "Allow visitors to message me", visibility.allowMessages)}
      ${setting("allowCalls", "Allow phone calls", visibility.allowCalls)}
      ${setting("showPhone", "Show my phone number", visibility.showPhone)}
      ${setting("showWhatsapp", "Show WhatsApp contact", visibility.showWhatsapp)}
      <button class="primary-button" id="saveContact">Save preferences</button>
    `);

    $("#saveContact").onclick = () => {
      ["allowMessages", "allowCalls", "showPhone", "showWhatsapp"]
        .forEach(k => visibility[k] = $("#" + k).checked);

      closeModal();
      toast("Contact preferences saved for this session");
    };

    return;
  }

  const forms = {
    edit: `
      <h2>Edit business profile</h2>
      <label>Business or display name</label>
      <input value="${esc(profileName)}" id="editName">
      <label>Short description</label>
      <textarea id="editDescription">${esc(profileDescription)}</textarea>
      <button class="primary-button" id="saveEdit">Save changes</button>
    `,

    visibility: `
      <h2>Visitor visibility</h2>
      <p>Choose what visitors can see when they open your profile.</p>
      ${setting("showPosts", "Show my posts and adverts", visibility.showPosts)}
      ${setting("showPhone", "Show my phone number", visibility.showPhone)}
      ${setting("showWhatsapp", "Show WhatsApp contact", visibility.showWhatsapp)}
      ${setting("showAddress", "Show my business address", visibility.showAddress)}
      ${setting("showFindGo", "Allow Find & Go location pin", visibility.showFindGo)}
      ${setting("showReviews", "Show reviews", visibility.showReviews)}
      <button class="primary-button" id="saveSettings">Save visibility</button>
    `,

    findgo: `
      <h2>Find &amp; Go location</h2>
      <p>These are demonstration preferences. Live location sharing and map navigation are not connected yet.</p>
      ${setting("findPin", "Show my business location pin", findPinEnabled)}
      ${setting("liveLocation", "Share live location when I turn it on", false)}
      <label>Business location / meeting point</label>
      <input id="findAddress" value="${esc(findAddress)}">
      <button class="primary-button" id="saveFindGo">Save Find &amp; Go settings</button>
    `,

    categories: `
      <h2>Business categories</h2>
      <p>Select the categories that describe your business.</p>
      ${["Building", "Fashion", "Home Services", "Beauty", "Furniture", "Food", "Electronics", "Professional Services", "Transport", "Agriculture"].map(c => `
        <label class="setting-row">
          <span>${esc(c)}</span>
          <input type="checkbox" class="business-category" value="${esc(c)}"
            ${["Building", "Home Services"].includes(c) ? "checked" : ""}>
        </label>
      `).join("")}
      <button class="primary-button" id="saveCategories">Save categories</button>
    `,

    settings: `
      <h2>Account settings</h2>
      ${setting("accountPublic", "Allow my business profile to appear in search", visibility.accountPublic)}
      ${setting("allowMessages", "Allow visitors to message me", visibility.allowMessages)}
      ${setting("allowComments", "Allow questions and comments on posts", visibility.allowComments)}
      ${setting("allowCalls", "Allow phone calls", visibility.allowCalls)}
      <button class="primary-button" id="saveSettings">Save settings</button>
    `,

    help: `
      <h2>Help &amp; support</h2>
      <p>Area Connect helps people discover businesses, products, artisans and services by area. This prototype uses sample accounts and local-only demonstration settings.</p>
      <button class="primary-button" id="helpOk">Okay</button>
    `
  };

  openModal(forms[action] || forms.settings);

  $("#saveSettings")?.addEventListener("click", () => {
    [
      "showPosts", "showPhone", "showWhatsapp", "showAddress",
      "showFindGo", "showReviews", "accountPublic",
      "allowMessages", "allowComments", "allowCalls"
    ].forEach(k => {
      const el = $("#" + k);
      if (el) visibility[k] = el.checked;
    });

    closeModal();
    renderProfile();
    toast("Settings saved for this prototype session");
  });

  $("#saveEdit")?.addEventListener("click", () => {
    profileName = $("#editName").value.trim() || profileName;
    profileDescription = $("#editDescription").value.trim();

    closeModal();
    renderProfile();
    toast("Profile updated for this session");
  });

  $("#saveFindGo")?.addEventListener("click", () => {
    findPinEnabled = $("#findPin")?.checked ?? true;
    findAddress = $("#findAddress")?.value.trim() || currentArea;
    currentArea = findAddress;

    closeModal();
    renderProfile();
    toast("Find & Go preferences saved for this session");
  });

  $("#saveCategories")?.addEventListener("click", () => {
    closeModal();
    toast("Business categories saved for this session");
  });

  $("#helpOk")?.addEventListener("click", closeModal);
}

/* CREATE POST WITH IMAGE / VIDEO PREVIEW */

function createPost() {
  activeProfileOwner = myBusiness;
  viewingPublicProfile = false;

  openModal(`
    <h2>Create a post</h2>
    <p>Share a product, service, project picture or business video.</p>

    <label>Post title</label>
    <input id="newPostTitle" placeholder="What are you sharing?">

    <label>Description</label>
    <textarea id="newPostDescription"
      placeholder="Tell visitors about this post..."></textarea>

    <label>Choose a picture or video</label>
    <input id="newPostFile" type="file" accept="image/*,video/*">

    <div id="acPostPreview" class="ac-preview" hidden></div>

    <button class="primary-button" id="publishPost">Publish post</button>

    <small>This prototype keeps new posts in this page session only. They are not permanently uploaded.</small>
  `);

  const fileInput = $("#newPostFile");
  const preview = $("#acPostPreview");

  fileInput.addEventListener("change", e => {
    const file = e.target.files[0];

    if (postPreviewUrl) {
      URL.revokeObjectURL(postPreviewUrl);
      postPreviewUrl = "";
    }

    if (!file) {
      preview.hidden = true;
      preview.innerHTML = "";
      return;
    }

    if (!file.type.startsWith("image/") &&
        !file.type.startsWith("video/")) {
      toast("Choose an image or video file");
      e.target.value = "";
      return;
    }

    postPreviewUrl = URL.createObjectURL(file);
    preview.hidden = false;

    preview.innerHTML = file.type.startsWith("video/")
      ? `<p>Video preview</p>
         <video src="${postPreviewUrl}" controls playsinline preload="metadata"></video>`
      : `<p>Image preview</p>
         <img src="${postPreviewUrl}" alt="Selected post preview">`;
  });

  $("#publishPost").onclick = () => {
    const title = $("#newPostTitle").value.trim();
    const description = $("#newPostDescription").value.trim();
    const file = fileInput.files[0];

    if (!title) return toast("Please enter a post title");
    if (!file) return toast("Please choose a picture or video");

    const postUrl = URL.createObjectURL(file);

    const post = {
      id: Date.now(),
      title,
      description,
      owner: myBusiness,
      area: currentArea,
      image: postUrl,
      video: file.type.startsWith("video/"),
      likes: 0,
      createdAt: Date.now()
    };

    profilePosts.unshift(post);
    localPosts.unshift(post);
    explorePosts.unshift(post);

    selectedProfilePost = 0;

    closeModal();
    renderExplore();
    renderLocal();
    goPage("profile");

    toast("Post published to your profile, My Area and Explore");
  };
}

/* PROFILE PICTURE */

function handleProfilePicture(file) {
  if (!file || !file.type.startsWith("image/")) {
    toast("Please choose an image");
    return;
  }

  if (profilePicture) URL.revokeObjectURL(profilePicture);

  profilePicture = URL.createObjectURL(file);
  renderAvatar();
  toast("Profile picture updated for this session");
}

/* AREA SELECTOR */

function renderAreaChoices() {
  const list = $("#areaChoices");
  if (!list) return;
  // The signed-in Supabase area registry is the source of truth.
  // Do not show hard-coded demonstration locations as real areas.
  list.innerHTML = '<p class="ac-no-area-results">Loading registered areas…</p>';
}

window.areaConnectSetCurrentArea = function(value) {
  currentArea = String(value || "").trim();
  findAddress = currentArea;
  if ($("#currentArea")) $("#currentArea").textContent = currentArea;
  if ($("#myAreaName")) $("#myAreaName").textContent = currentArea;
};

/* INITIALIZATION */

function init() {
  renderAds();
  renderExplore();
  renderLocal();
  renderProfile();
  renderConversations();
  renderDirectory();
  renderAreaChoices();

  $$("[data-page]").forEach(b => {
    b.addEventListener("click", () => {
      if (b.dataset.page === "profile") {
        viewingPublicProfile = false;
        activeProfileOwner = myBusiness;
      }

      goPage(b.dataset.page);
    });
  });

  $("#notificationButton")?.addEventListener("click", () => goPage("notifications"));
  $("#areaSelector")?.addEventListener("click", () => goPage("area"));
  $("#areaDropdownButton")?.addEventListener("click", () => goPage("area"));

  $("#profileMenuButton")?.addEventListener("click", () => {
    $("#profileMenu")?.classList.toggle("hidden");
  });

  $("#profileMenu")?.addEventListener("click", e => {
    const b = e.target.closest("[data-profile-action]");
    if (b) profileAction(b.dataset.profileAction);
  });

  $("#createPostButton")?.addEventListener("click", createPost);

  $("#changeProfilePictureButton")?.addEventListener("click", () => {
    $("#profilePictureInput")?.click();
  });

  $("#profileAvatarButton")?.addEventListener("click", () => {
    $("#profilePictureInput")?.click();
  });

  $("#profilePictureInput")?.addEventListener("change", e => {
    handleProfilePicture(e.target.files[0]);
    e.target.value = "";
  });

  $("#searchForm")?.addEventListener("submit", e => {
    e.preventDefault();
    $("#directorySearchInput").value = $("#searchInput").value;
    activeCategory = "All";
    goPage("search");
    renderDirectory($("#searchInput").value);
  });

  $("#directorySearchForm")?.addEventListener("submit", e => {
    e.preventDefault();
    renderDirectory($("#directorySearchInput").value);
  });

  $("#directorySearchInput")?.addEventListener("input", e => {
    renderDirectory(e.target.value);
  });

  $("#areaSearch")?.addEventListener("input", e => {
    renderAreaChoices(e.target.value);
  });

  $("#createAreaButton")?.addEventListener("click", () => openModal(`
    <h2>Create a new area</h2>
    <p>For this prototype, add a demonstration browsing area.</p>
    <label>Area or neighbourhood name</label>
    <input id="newAreaName" placeholder="Enter area name">
    <button class="primary-button" id="saveNewArea">Add area</button>
  `));

  $("#modalClose")?.addEventListener("click", closeModal);

  $("#modalOverlay")?.addEventListener("click", e => {
    if (e.target.id === "modalOverlay") closeModal();
  });

  /* Main delegated click handler */

  document.addEventListener("click", e => {
    const post = e.target.closest("[data-open-post]");
    if (post) {
      openPost(Number(post.dataset.openPost));
      return;
    }

    const ad = e.target.closest("[data-open-ad]");
    if (ad) {
      openAd(Number(ad.dataset.openAd));
      return;
    }

    const local = e.target.closest("[data-open-local]");
    if (local) {
      openLocalPost(Number(local.dataset.openLocal));
      return;
    }

    const artisan = e.target.closest("[data-artisan]");
    if (artisan) {
      openArtisan(Number(artisan.dataset.artisan));
      return;
    }

    const category = e.target.closest("[data-category]");
    if (category) {
      activeCategory = category.dataset.category;
      renderDirectory($("#directorySearchInput")?.value || "");
      return;
    }

    const area = e.target.closest("[data-area-choice]");
    if (area) {
      currentArea = area.dataset.areaChoice;
      findAddress = currentArea;

      if ($("#currentArea")) $("#currentArea").textContent = currentArea;
      if ($("#myAreaName")) $("#myAreaName").textContent = currentArea;

      renderLocal();
      goPage("home");
      toast("Browsing area changed");
      return;
    }

    const convo = e.target.closest("[data-conversation]");
    if (convo) {
      selectedConversation = Number(convo.dataset.conversation);
      renderConversations();
      return;
    }

    const thumb = e.target.closest("[data-profile-post]");
    if (thumb) {
      showProfilePost(Number(thumb.dataset.profilePost));
      return;
    }

    if (e.target.closest("#acCompactFind")) {
      const business = getArtisan(activeProfileOwner);
      const location = activeProfileOwner === myBusiness
        ? findAddress
        : (business?.area || "Location not shared");

      toast("Business location: " + location);
      return;
    }

    if (e.target.id === "saveNewArea") {
      const input = $("#newAreaName");
      const value = input?.value.trim();
      if (!value) return;

      const name = value + ", Abuja";
      const item = document.createElement("article");

      item.className = "result-item";
      item.dataset.areaChoice = name;
      item.innerHTML = `
        <div class="result-details">
          <strong>${esc(name)}</strong>
          <p>New demonstration area</p>
        </div>
      `;

      $("#areaChoices").prepend(item);
      closeModal();
      toast("Area added to this session");
    }
  });

  /* Keyboard accessibility */

  document.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;

    const card = e.target.closest(
      "[data-open-ad], [data-open-post], [data-open-local], [data-profile-post]"
    );

    if (card) {
      e.preventDefault();
      card.click();
    }

    if (e.key === "Escape") {
      closeFullScreen();
      closeModal();
    }
  });

  /* Chat messages */

  document.addEventListener("submit", e => {
    if (e.target.id !== "chatForm") return;

    e.preventDefault();

    const input = $("#chatInput");
    const value = input.value.trim();

    if (!value) return;

    conversations[selectedConversation].messages.push([value, "mine"]);
    conversations[selectedConversation].preview = value;

    renderConversations();
    toast("Demonstration message added to this session");
  });

  /* Notifications */

  if ($("#notificationList")) {
    $("#notificationList").innerHTML = [
      ["New enquiry", "A customer is interested in your service."],
      ["Business discovery", "Your business appeared in a sample Explore placement."],
      ["Area update", "New demonstration posts are available in your selected area."]
    ].map(n => `
      <div class="notification-item">
        ${esc(n[0])}
        <small>${esc(n[1])}</small>
      </div>
    `).join("");
  }

  renderAvatar();
}

/* EXTRA STYLES FOR THE NEW CONTROLS */

const acStyles = document.createElement("style");

acStyles.textContent = `
  .ac-compact-find {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    margin: 8px 0 10px;
    padding: 8px 13px;
    border: 1px solid #57baf2;
    border-radius: 20px;
    background: #087bc4;
    color: white;
    font-size: 12px;
    font-weight: 700;
  }

  .ac-compact-find[hidden] {
    display: none !important;
  }

  .ac-post-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 14px 0;
  }

  .ac-post-actions button {
    border: 1px solid rgba(150,210,255,.3);
    border-radius: 18px;
    padding: 9px 12px;
    background: #123c5a;
    color: #f3f8ff;
    font-size: 12px;
  }

  .ac-post-actions button.active {
    background: #176da4;
    border-color: #81d5ff;
  }

  .ac-comment-list {
    display: grid;
    gap: 8px;
    margin: 12px 0;
  }

  .ac-comment {
    padding: 9px;
    border-radius: 10px;
    background: #102f49;
    color: #f3f8ff;
    font-size: 12px;
  }

  .ac-preview {
    margin: 12px 0;
    padding: 8px;
    border: 1px solid rgba(130,204,255,.3);
    border-radius: 12px;
    background: #041729;
  }

  .ac-preview img,
  .ac-preview video {
    display: block;
    width: 100%;
    max-height: 260px;
    object-fit: contain;
    border-radius: 8px;
    background: #020b14;
  }

  .ac-preview p {
    color: #b8d8ee;
    font-size: 12px;
  }

  .ac-fullscreen {
    position: fixed;
    inset: 0;
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    background: #000f;
  }

  .ac-fullscreen img,
  .ac-fullscreen video {
    max-width: 100%;
    max-height: 90dvh;
    object-fit: contain;
  }

  .ac-fullscreen button {
    position: absolute;
    top: max(16px, env(safe-area-inset-top));
    right: 16px;
    z-index: 2;
    border: 1px solid #ffffff66;
    border-radius: 50%;
    width: 42px;
    height: 42px;
    background: #102b42;
    color: white;
    font-size: 23px;
  }

  .ac-fullscreen-trigger {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 4;
    border: 1px solid #ffffff66;
    border-radius: 20px;
    background: #061a2bd9;
    color: white;
    padding: 8px 11px;
    font-size: 12px;
  }

  .floating-menu,
  .floating-menu button,
  .setting-row,
  #modalBody,
  #modalBody label,
  #modalBody p,
  #modalBody span {
    color: #f3f8ff;
  }
`;

document.head.appendChild(acStyles);

/* START THE APP ONCE */

init();

/* =========================================
   AREA CONNECT — VIDEO + VISITOR CORRECTION
   Paste AFTER the existing init();
========================================= */

/* 1. Reliably capture a real video frame */
async function acMakeVideoThumbnail(videoUrl) {
  return new Promise(resolve => {
    const video = document.createElement("video");
    let finished = false;
    let timeout;

    const finish = value => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);

      try {
        video.pause();
        video.removeAttribute("src");
        video.load();
      } catch {}

      resolve(value || "");
    };

    const capture = () => {
      if (finished) return;

      try {
        if (!video.videoWidth || !video.videoHeight) return;

        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const context = canvas.getContext("2d");
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        finish(canvas.toDataURL("image/jpeg", 0.88));
      } catch {
        finish("");
      }
    };

    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    video.addEventListener("loadeddata", () => {
      try {
        if (video.duration > 0.25) {
          video.currentTime = Math.min(0.5, video.duration / 3);
        } else {
          capture();
        }
      } catch {
        capture();
      }
    });

    video.addEventListener("seeked", capture);
    video.addEventListener("error", () => finish(""));

    timeout = setTimeout(() => {
      if (video.readyState >= 2) capture();
      else finish("");
    }, 12000);

    video.src = videoUrl;
    video.load();
  });
}

/* 2. Ensure every video post has a thumbnail */
async function acEnsurePostThumbnail(post) {
  if (!post || !post.video || post.thumbnail || !post.image) {
    return post?.thumbnail || "";
  }

  const thumbnail = await acMakeVideoThumbnail(post.image);

  if (thumbnail) {
    post.thumbnail = thumbnail;
  }

  return thumbnail;
}

/* 3. Consistent video markup */
function acVideoMarkup(post, controls = false) {
  const poster = post.thumbnail
    ? `poster="${esc(post.thumbnail)}"`
    : "";

  return `
    <video
      src="${esc(post.image || "")}"
      ${poster}
      ${controls ? "controls" : ""}
      muted
      playsinline
      preload="${controls ? "auto" : "metadata"}"
      ${controls ? "" : "data-ac-preview"}
    ></video>
  `;
}

/* 4. Main selected-post viewer */
mediaElement = function(post) {
  if (!post) return "";

  if (post.video) {
    return acVideoMarkup(post, true);
  }

  return imageCard(post.image, post.title);
};

/* 5. Explore board cards */
postCard = function(post) {
  return `
    <article class="post-card"
      data-open-post="${post.id}"
      role="button"
      tabindex="0">

      ${post.video
        ? acVideoMarkup(post)
        : imageCard(post.image, post.title)}

      <div class="media-shade"></div>

      <div class="post-card-content">
        <span class="post-location">${esc(post.area || "")}</span>
        <h3>${esc(post.title || "")}</h3>
        <p>${esc(post.owner || "")}</p>
      </div>
    </article>
  `;
};

/* 6. My Area cards */
renderLocal = function() {
  const combined = [
    ...profilePosts,
    ...localPosts,
    ...explorePosts
  ];

  const seen = new Set();

  const posts = combined.filter(post => {
    if (post.area !== currentArea) return false;

    const key = String(post.id);
    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });

  const list = posts.length ? posts : [{
    id: 0,
    title: "No posts in this area yet",
    owner: "Area Connect",
    area: currentArea,
    image: media.building,
    description: "New posts will appear here when businesses publish.",
    empty: true
  }];

  const track = $("#localTrack");
  if (!track) return;

  track.innerHTML = list.map(post => `
    <article class="local-post"
      ${post.empty ? "" : `data-open-local="${post.id}"`}
      role="button"
      tabindex="0">

      ${post.video
        ? acVideoMarkup(post)
        : imageCard(post.image, post.title)}

      <div class="media-shade"></div>

      <div class="local-post-content">
        <span class="local-post-location">${esc(post.area || "")}</span>
        <h3>${esc(post.title || "")}</h3>
        <p>${esc(post.owner || "")} · ${esc(post.description || "")}</p>
      </div>
    </article>
  `).join("");

  makeDots("#localDots", list.length);
  observeTrack("#localTrack", "#localDots");

  acStartVisibleVideoPreviews();
};

/* 7. Profile gallery thumbnails */
renderGalleryThumbnails = function(posts) {
  const gallery = $("#galleryThumbnails");
  if (!gallery) return;

  gallery.innerHTML = posts.map((post, index) => `
    <div class="gallery-thumbnail
      ${index === selectedProfilePost ? "active" : ""}"
      data-profile-post="${index}"
      role="button"
      tabindex="0">

      ${post.video
        ? `
          <img
            src="${esc(post.thumbnail || "")}"
            alt="${esc(post.title || "Video thumbnail")}"
            class="ac-gallery-poster"
          >
          <span class="ac-video-label">▶</span>
        `
        : imageCard(post.image, post.title)}

      <span>${esc(post.title || "")}</span>
    </div>
  `).join("");
};

/* 8. Video previews play when visible */
let acVideoObserver;

function acStartVisibleVideoPreviews() {
  if (!("IntersectionObserver" in window)) return;

  if (acVideoObserver) {
    acVideoObserver.disconnect();
  }

  acVideoObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target;

      if (entry.isIntersecting) {
        video.muted = true;
        video.playsInline = true;

        const attempt = video.play();

        if (attempt?.then) {
          attempt.then(() => {
            clearTimeout(video.acPreviewTimer);

            video.acPreviewTimer = setTimeout(() => {
              video.pause();

              try {
                video.currentTime = 0;
              } catch {}
            }, 3000);
          }).catch(() => {});
        }
      } else {
        clearTimeout(video.acPreviewTimer);
        video.pause();

        try {
          video.currentTime = 0;
        } catch {}
      }
    });
  }, { threshold: 0.55 });

  document.querySelectorAll("[data-ac-preview]").forEach(video => {
    acVideoObserver.observe(video);
  });
}

/* 9. Repair thumbnails on posts already in memory */
function acUsesDatabaseOwnGallery() {
  return Boolean(
    window.areaConnectSupabase &&
    window.areaConnectCurrentUser &&
    !viewingPublicProfile &&
    activeProfileOwner === myBusiness
  );
}

async function acRepairExistingThumbnails() {
  const allPosts = [
    ...profilePosts,
    ...localPosts,
    ...explorePosts
  ];

  const seen = new Set();

  for (const post of allPosts) {
    if (!post.video || seen.has(String(post.id))) continue;

    seen.add(String(post.id));
    await acEnsurePostThumbnail(post);
  }

  // Keep the legacy demo renderer away from the signed-in user's database gallery.
  if (acUsesDatabaseOwnGallery()) return;
  renderGalleryThumbnails(getOwnerPosts(activeProfileOwner || myBusiness));
  acStartVisibleVideoPreviews();
}

/* 10. Replace the create-post flow */
createPost = function() {
  activeProfileOwner = myBusiness;
  viewingPublicProfile = false;

  openModal(`
    <h2>Create a post</h2>
    <p>Share a product, service, project picture or business video.</p>

    <label>Post title</label>
    <input id="newPostTitle" placeholder="What are you sharing?">

    <label>Description</label>
    <textarea id="newPostDescription"
      placeholder="Tell visitors about this post..."></textarea>

    <label>Choose a picture or video</label>
    <input id="newPostFile" type="file" accept="image/*,video/*">

    <div id="acPostPreview" class="ac-preview" hidden></div>

    <button class="primary-button" id="publishPost">
      Publish post
    </button>

    <small>This prototype keeps new posts in this page session only.</small>
  `);

  const fileInput = $("#newPostFile");
  const preview = $("#acPostPreview");

  let selectedFile = null;
  let selectedUrl = "";
  let selectedThumbnail = "";
  let selectionNumber = 0;

  fileInput.addEventListener("change", async event => {
    const file = event.target.files[0];
    const thisSelection = ++selectionNumber;

    if (selectedUrl) URL.revokeObjectURL(selectedUrl);

    selectedFile = null;
    selectedUrl = "";
    selectedThumbnail = "";

    if (!file) {
      preview.hidden = true;
      preview.innerHTML = "";
      return;
    }

    if (!file.type.startsWith("image/") &&
        !file.type.startsWith("video/")) {
      toast("Choose an image or video file");
      fileInput.value = "";
      return;
    }

    selectedFile = file;
    selectedUrl = URL.createObjectURL(file);
    preview.hidden = false;

    if (file.type.startsWith("video/")) {
      preview.innerHTML = `
        <p>Preparing video thumbnail...</p>
        <video
          src="${selectedUrl}"
          controls
          playsinline
          muted
          preload="auto"
        ></video>
      `;

      selectedThumbnail = await acMakeVideoThumbnail(selectedUrl);

      if (thisSelection !== selectionNumber) return;

      const video = preview.querySelector("video");

      if (video && selectedThumbnail) {
        video.setAttribute("poster", selectedThumbnail);
      }

      preview.querySelector("p").textContent =
        selectedThumbnail
          ? "Video thumbnail ready — play to review"
          : "Video selected — thumbnail could not be captured";
    } else {
      preview.innerHTML = `
        <p>Image preview</p>
        <img src="${selectedUrl}" alt="Selected post preview">
      `;
    }
  });

  $("#publishPost").onclick = async () => {
    const title = $("#newPostTitle").value.trim();
    const description = $("#newPostDescription").value.trim();

    if (!title) return toast("Please enter a post title");
    if (!selectedFile) return toast("Please choose a picture or video");

    const button = $("#publishPost");
    button.disabled = true;
    button.textContent = "Preparing post...";

    const file = selectedFile;
    const postUrl = selectedUrl;
    const isVideo = file.type.startsWith("video/");

    let thumbnail = selectedThumbnail;

    if (isVideo && !thumbnail) {
      thumbnail = await acMakeVideoThumbnail(postUrl);
    }

    const post = {
      id: Date.now(),
      title,
      description,
      owner: myBusiness,
      area: currentArea,
      image: postUrl,
      thumbnail,
      video: isVideo,
      likes: 0,
      createdAt: Date.now()
    };

    profilePosts.unshift(post);
    localPosts.unshift(post);
    explorePosts.unshift(post);

    /* Keep the published media URL alive for this session */
    selectedUrl = "";
    selectedFile = null;
    selectedThumbnail = "";

    selectedProfilePost = 0;

    closeModal();

    renderExplore();
    renderLocal();
    goPage("profile");

    acStartVisibleVideoPreviews();

    toast("Post published to your profile, My Area and Explore");
  };
};

/* 11. Hide owner controls when visiting another business */
const acOriginalRenderProfile = renderProfile;

renderProfile = function() {
  acOriginalRenderProfile();

  const visitor =
    viewingPublicProfile &&
    activeProfileOwner !== myBusiness;

  const ownerOnlySelectors = [
    "#profileMenuButton",
    "#profileMenu",
    "#createPostButton",
    "#changeProfilePictureButton",
    "#profilePictureInput",
    "#profileAvatarButton",
    ".avatar-edit-button"
  ];

  ownerOnlySelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
      element.hidden = visitor;
    });
  });

  const introButton = $(".profile-intro .primary-button");
  if (introButton) introButton.hidden = visitor;

  const findButton = $("#acCompactFind");

  if (findButton) {
    const business = getArtisan(activeProfileOwner);

    const available = activeProfileOwner === myBusiness
      ? visibility.showFindGo && findPinEnabled
      : Boolean(business?.live);

    findButton.hidden = !available;
  }
};

/* 12. Remove the visible native profile-picture file input */
const acFileInputStyles = document.createElement("style");

acFileInputStyles.textContent = `
  #profilePictureInput {
    display: none !important;
  }
`;

document.head.appendChild(acFileInputStyles);

/* 13. Video and thumbnail styling */
const acVideoStyles = document.createElement("style");

acVideoStyles.textContent = `
  .post-card video,
  .local-post video {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    background: #102a42;
  }

  .ac-preview video,
  .ac-preview img {
    width: 100%;
    max-height: 320px;
    display: block;
    object-fit: contain;
    background: #102a42;
    border-radius: 10px;
  }

  .gallery-thumbnail img.ac-gallery-poster {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }

  .gallery-thumbnail {
    position: relative;
    overflow: hidden;
  }

  .gallery-thumbnail .ac-video-label {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 2;
    color: white;
    background: rgba(0,0,0,.65);
    padding: 5px 8px;
    border-radius: 20px;
  }

  .post-card,
  .local-post {
    background: #102a42;
  }

  #profileMenuButton[hidden],
  #profileMenu[hidden],
  #createPostButton[hidden],
  #changeProfilePictureButton[hidden],
  #profilePictureInput[hidden],
  #profileAvatarButton[hidden],
  .avatar-edit-button[hidden] {
    display: none !important;
  }
`;

document.head.appendChild(acVideoStyles);

/* 14. Keep video previews working after new content appears */
document.addEventListener("click", () => {
  setTimeout(acStartVisibleVideoPreviews, 150);
});

/* 15. Fix Escape key closing the modal */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const modal = $("#modalOverlay");
    if (modal) closeModal();
  }
});

/* 16. Refresh the visible sections */
renderExplore();
renderLocal();
renderProfile();
acStartVisibleVideoPreviews();
acRepairExistingThumbnails();

/* =========================================
   AREA CONNECT — AUTOMATIC EXPLORE ROTATION
   Moves through Explore posts every 8 seconds
========================================= */

let acExploreRotationTimer = null;
let acExploreResumeTimer = null;

function acStartExploreRotation() {
  const track = document.querySelector("#exploreTrack");
  if (!track) return;

  clearInterval(acExploreRotationTimer);
  clearTimeout(acExploreResumeTimer);

  acExploreRotationTimer = setInterval(() => {
    // Do not rotate while the visitor is interacting
    if (document.hidden) return;

    const maxScroll = track.scrollWidth - track.clientWidth;

    // Nothing to rotate if all posts fit on one screen
    if (maxScroll <= 8) return;

    const nextPosition = track.scrollLeft + track.clientWidth;

    if (nextPosition >= maxScroll - 8) {
      track.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    } else {
      track.scrollTo({
        left: nextPosition,
        behavior: "smooth"
      });
    }
  }, 8000);

  // Pause rotation when the visitor touches or uses the board
  const pauseRotation = () => {
    clearInterval(acExploreRotationTimer);
    clearTimeout(acExploreResumeTimer);

    acExploreResumeTimer = setTimeout(() => {
      acStartExploreRotation();
    }, 12000);
  };

  if (!track.dataset.acRotationEvents) {
    track.dataset.acRotationEvents = "true";

    ["touchstart", "pointerdown", "wheel", "keydown"].forEach(eventName => {
      track.addEventListener(eventName, pauseRotation, { passive: true });
    });
  }
}

// Start automatic rotation
acStartExploreRotation();

// Restart when the visitor returns to the app
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    acStartExploreRotation();
  }
});

/* =========================================
   AREA CONNECT — FINAL CORRECTION BLOCK
   Append this at the VERY BOTTOM of script.js
========================================= */

/* 1. VIDEO THUMBNAILS IN UPLOAD PREVIEW */
document.addEventListener("change", async event => {
  if (event.target.id !== "newPostFile") return;

  const file = event.target.files?.[0];
  if (!file || !file.type.startsWith("video/")) return;

  const preview = document.querySelector("#acPostPreview");
  if (!preview) return;

  const selectedUrl = URL.createObjectURL(file);

  try {
    const thumbnail = await acMakeVideoThumbnail(selectedUrl);

    if (!thumbnail || !preview.isConnected) return;

    const video = preview.querySelector("video");
    if (video) video.setAttribute("poster", thumbnail);

    let poster = preview.querySelector(".ac-upload-thumbnail");

    if (!poster) {
      poster = document.createElement("img");
      poster.className = "ac-upload-thumbnail";
      poster.alt = "Video thumbnail";
      preview.insertBefore(poster, preview.firstChild);
    }

    poster.src = thumbnail;
  } finally {
    URL.revokeObjectURL(selectedUrl);
  }
});

/* 2. IMPROVED PROFILE VIDEO THUMBNAILS */
const acPreviousGalleryRenderer = renderGalleryThumbnails;

renderGalleryThumbnails = function(posts) {
  const gallery = document.querySelector("#galleryThumbnails");
  if (!gallery) return;

  gallery.innerHTML = posts.map((post, index) => `
    <div class="gallery-thumbnail
      ${index === selectedProfilePost ? "active" : ""}"
      data-profile-post="${index}"
      role="button"
      tabindex="0">

      ${
        post.video
          ? post.thumbnail
            ? `<img class="ac-gallery-poster"
                 src="${esc(post.thumbnail)}"
                 alt="${esc(post.title)}">`
            : `<div class="ac-video-placeholder">
                 <span>▶</span>
                 <small>VIDEO</small>
               </div>`
          : imageCard(post.image, post.title)
      }

      ${post.video ? `<span class="ac-video-label">▶</span>` : ""}
      <span>${esc(post.title || "")}</span>
    </div>
  `).join("");
};

/* 3. REPAIR VIDEO THUMBNAILS AS THEY BECOME AVAILABLE */
async function acRefreshVideoThumbnails() {
  const allPosts = [
    ...profilePosts,
    ...localPosts,
    ...explorePosts
  ];

  const uniquePosts = [...new Map(
    allPosts.map(post => [String(post.id), post])
  ).values()];

  for (const post of uniquePosts) {
    if (post.video && !post.thumbnail) {
      await acEnsurePostThumbnail(post);
    }
  }

  // Do not let asynchronous demo thumbnail repair overwrite Supabase posts.
  if (acUsesDatabaseOwnGallery()) return;
  renderGalleryThumbnails(getOwnerPosts(activeProfileOwner));
}

acRefreshVideoThumbnails();

/* 4. COMPLETELY HIDE OWNER CONTROLS FOR VISITORS */
function acApplyVisitorPrivacy() {
  const visitor =
    viewingPublicProfile &&
    activeProfileOwner !== myBusiness;

  const selectors = [
    "#profileMenuButton",
    "#profileMenu",
    "#createPostButton",
    "#changeProfilePictureButton",
    "#profilePictureInput",
    "#profileAvatarButton",
    ".avatar-edit-button",
    ".profile-intro .primary-button"
  ];

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
      element.hidden = visitor;
      element.style.setProperty(
        "display",
        visitor ? "none" : "",
        "important"
      );
    });
  });

  if (visitor) {
    document.querySelector("#profileMenu")?.classList.add("hidden");
  }
}

const acRenderProfileBeforePrivacy = renderProfile;

renderProfile = function() {
  acRenderProfileBeforePrivacy();
  acApplyVisitorPrivacy();
};

/* 5. SPONSORED BILLBOARD COUNTDOWN AND AUTO-ROTATION */
const acBillboardStyle = document.createElement("style");

acBillboardStyle.textContent = `
  #acAdCountdown {
    color: #8bd8ff;
    font-size: 11px;
    font-weight: 700;
    margin-left: 8px;
    white-space: nowrap;
  }

  .ac-upload-thumbnail {
    display: block;
    width: 100%;
    max-height: 190px;
    object-fit: contain;
    border-radius: 9px;
    margin-bottom: 10px;
    background: #102a42;
  }

  .ac-video-placeholder {
    width: 100%;
    height: 100%;
    min-height: 75px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    color: #bce8ff;
    background: linear-gradient(135deg, #123b59, #061728);
  }

  .ac-video-placeholder span {
    font-size: 24px;
  }

  .ac-video-placeholder small {
    font-size: 9px;
    letter-spacing: 2px;
  }

  .gallery-thumbnail .ac-gallery-poster {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Independent floating navigation controls */
  .bottom-nav {
    display: contents !important;
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
  }

  .bottom-nav .nav-item {
    position: fixed !important;
    z-index: 100 !important;
    bottom: max(16px, env(safe-area-inset-bottom)) !important;
    width: 66px !important;
    min-height: 58px !important;
    padding: 8px 5px !important;
    border: 1px solid rgba(130, 204, 255, .35) !important;
    border-radius: 18px !important;
    background: rgba(5, 25, 43, .94) !important;
    box-shadow: 0 5px 22px rgba(0,0,0,.35) !important;
    backdrop-filter: blur(14px);
    transform: translateX(-50%);
  }

  .bottom-nav .nav-item:nth-child(1) {
    left: 15% !important;
  }

  .bottom-nav .nav-item:nth-child(2) {
    left: 50% !important;
  }

  .bottom-nav .nav-item:nth-child(3) {
    left: 85% !important;
  }

  .bottom-nav .nav-item span {
    display: block;
    font-size: 20px;
  }

  .bottom-nav .nav-item small {
    font-size: 10px;
  }

  /* Floating area and notification controls */
  .header-tools {
    display: contents !important;
  }

  #areaSelector {
    position: fixed !important;
    z-index: 101 !important;
    top: max(12px, env(safe-area-inset-top)) !important;
    right: 62px !important;
    max-width: 190px;
    background: rgba(5, 25, 43, .95) !important;
    backdrop-filter: blur(12px);
  }

  #notificationButton {
    position: fixed !important;
    z-index: 102 !important;
    top: max(12px, env(safe-area-inset-top)) !important;
    right: 12px !important;
    background: rgba(5, 25, 43, .95) !important;
    backdrop-filter: blur(12px);
  }

  .bottom-spacer {
    min-height: 95px;
  }

  @media (max-width: 380px) {
    .bottom-nav .nav-item {
      width: 60px !important;
    }
  }
`;

document.head.appendChild(acBillboardStyle);

function acStartBillboardCountdown() {
  const track = document.querySelector("#adsTrack");
  const footer = document.querySelector(".premium-section .carousel-footer");

  if (!track || !footer || !ads.length) return;

  let countdown = 10;

  let display = document.querySelector("#acAdCountdown");

  if (!display) {
    display = document.createElement("span");
    display.id = "acAdCountdown";
    footer.appendChild(display);
  }

  function currentSlide() {
    const width = track.clientWidth || 1;
    return Math.min(
      ads.length - 1,
      Math.max(0, Math.round(track.scrollLeft / width))
    );
  }

  function update() {
    display.textContent =
      `Next billboard in ${countdown}s`;
  }

  update();

  if (window.acBillboardTimer) {
    clearInterval(window.acBillboardTimer);
  }

  window.acBillboardTimer = setInterval(() => {
    if (document.hidden) return;

    countdown--;

    if (countdown <= 0) {
      const next = currentSlide() + 1;
      const destination = next >= ads.length ? 0 : next;

      track.scrollTo({
        left: destination * track.clientWidth,
        behavior: "smooth"
      });

      countdown = 10;
    }

    update();
  }, 1000);

  track.addEventListener("scroll", () => {
    countdown = 10;
    update();
  }, { passive: true });
}

/* 6. APPLY PRIVACY AND START BILLBOARD */
acApplyVisitorPrivacy();
acStartBillboardCountdown();

/* Keep the countdown running when the visitor returns */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    acStartBillboardCountdown();
  }
});

/* AREA CONNECT — FINAL GALLERY AND VISITOR FIX */

function acFixSmallVideoPreviews() {
  // The database posts module owns the signed-in user's gallery and timed previews.
  if (acUsesDatabaseOwnGallery()) return;
  const rail = document.getElementById("galleryThumbnails");
  if (!rail || typeof profilePosts === "undefined") return;

  const cards = rail.querySelectorAll(".gallery-thumbnail");

  cards.forEach((card, index) => {
    const post = profilePosts[index];
    if (!post) return;

    const isVideo =
      post.type === "video" ||
      post.mediaType === "video" ||
      (typeof post.url === "string" &&
        post.url.startsWith("blob:") &&
        post.thumbnail);

    if (!isVideo || typeof acVideoMarkup !== "function") return;

    // Do not rebuild a preview that is already installed.
    if (card.querySelector("video.ac-small-video-preview")) return;

    card.innerHTML = acVideoMarkup(post, false);

    const video = card.querySelector("video");
    if (!video) return;

    video.classList.add("ac-small-video-preview");
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = false;
    video.removeAttribute("controls");

    video.play().catch(() => {
      // The preview will play when the browser allows it.
    });
  });
}

function acHideVisitorOwnerMenu() {
  const isVisitor =
    typeof viewingPublicProfile !== "undefined"
      ? viewingPublicProfile
      : (
          typeof activeProfileOwner !== "undefined" &&
          typeof myBusiness !== "undefined" &&
          activeProfileOwner !== myBusiness
        );

  const menuButton = document.getElementById("profileMenuButton");
  const ownerMenu = document.getElementById("profileMenu");

  if (isVisitor) {
    if (menuButton) {
      menuButton.hidden = true;
      menuButton.style.setProperty("display", "none", "important");
    }

    if (ownerMenu) {
      ownerMenu.hidden = true;
      ownerMenu.classList.add("hidden");
      ownerMenu.style.setProperty("display", "none", "important");
    }
  } else {
    if (menuButton) {
      menuButton.hidden = false;
      menuButton.style.removeProperty("display");
    }

    if (ownerMenu) {
      ownerMenu.style.removeProperty("display");
    }
  }
}

// Recheck after profile content is rendered.
if (typeof renderProfile === "function") {
  const acOriginalRenderProfile = renderProfile;

  renderProfile = function (...args) {
    const result = acOriginalRenderProfile.apply(this, args);
    requestAnimationFrame(() => {
      acFixSmallVideoPreviews();
      acHideVisitorOwnerMenu();
    });
    return result;
  };
}

// Keep video previews working when the gallery is refreshed.
const acGalleryRail = document.getElementById("galleryThumbnails");

if (acGalleryRail) {
  new MutationObserver(() => {
    acFixSmallVideoPreviews();
  }).observe(acGalleryRail, { childList: true, subtree: true });
}

document.addEventListener("click", () => {
  requestAnimationFrame(acHideVisitorOwnerMenu);
});

requestAnimationFrame(() => {
  acFixSmallVideoPreviews();
  acHideVisitorOwnerMenu();
});
