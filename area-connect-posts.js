
/* AREA CONNECT — SUPABASE POSTS INTEGRATION */

const acPosts = {
  rows: [],
  user: null,
  profile: null,
  ready: false
};

const acEsc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;",
  '"': "&quot;", "'": "&#39;"
}[c]));

function acArea(profile) {
  return [
    profile?.area_name,
    profile?.town_city,
    profile?.district_lga,
    profile?.state_region,
    profile?.country
  ].filter(Boolean).join(", ");
}

function acPostObject(row) {
  const supabase = window.areaConnectSupabase;
  const bucket = "area-connect-posts";
  const mediaUrl = row.media_path
    ? supabase.storage.from(bucket).getPublicUrl(row.media_path).data.publicUrl
    : "";

  return {
    id: row.id,
    title: row.title || "",
    description: row.description || "",
    owner: row.business_name || "Area Connect business",
    area: row.area || "",
    image: mediaUrl,
    video: row.media_type === "video",
    likes: 0,
    createdAt: row.created_at
  };
}

async function acLoadPosts() {
  const supabase = window.areaConnectSupabase;
  if (!supabase) return;

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) throw sessionError;

  const user = sessionData.session?.user;
  if (!user) return;

  acPosts.user = user;
  acPosts.profile = window.areaConnectCurrentProfile || {};

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  acPosts.rows = data || [];
  acPosts.ready = true;

  acRenderOwnProfile();
  acRenderFeeds();
}

function acRenderOwnProfile() {
  const userId = acPosts.user?.id;
  if (!userId) return;

  const ownPosts = acPosts.rows
    .filter(post => post.user_id === userId)
    .map(acPostObject);

  const rail = document.getElementById("galleryThumbnails");
  const viewer = document.getElementById("galleryViewer");

  ["profilePostCount", "galleryCount"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(ownPosts.length);
  });

  if (rail) {
    rail.innerHTML = ownPosts.length
      ? ownPosts.map((post, index) => `
          <div class="gallery-thumbnail ${index === 0 ? "active" : ""}"
               data-ac-profile-post="${index}">
            ${post.video
              ? `<video src="${acEsc(post.image)}" muted playsinline preload="metadata"></video>`
              : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`}
            <span>${acEsc(post.title)}</span>
          </div>
        `).join("")
      : "<p>No posts available yet. Create your first post.</p>";
  }

  if (viewer) {
    viewer.innerHTML = ownPosts.length
      ? acViewerMarkup(ownPosts[0])
      : '<div class="gallery-empty">Your published posts will appear here.</div>';
  }

  if (rail) {
    rail.querySelectorAll("[data-ac-profile-post]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.acProfilePost);
        rail.querySelectorAll(".gallery-thumbnail")
          .forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        if (viewer) viewer.innerHTML = acViewerMarkup(ownPosts[index]);
      });
    });
  }
}

function acViewerMarkup(post) {
  return `
    <div class="media-frame">
      ${post.video
        ? `<video src="${acEsc(post.image)}" controls playsinline></video>`
        : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`}
    </div>
    <div class="stage-caption">
      <strong>${acEsc(post.title)}</strong>
      <small>${acEsc(post.area)} · ${acEsc(post.description)}</small>
    </div>
  `;
}

function acRenderFeeds() {
  const posts = acPosts.rows.map(acPostObject);

  const explore = document.getElementById("exploreTrack");
  if (explore && posts.length) {
    explore.innerHTML = posts.map(post => `
      <article class="post-card" data-ac-db-post="${post.id}">
        ${post.video
          ? `<video src="${acEsc(post.image)}" muted loop playsinline preload="metadata"></video>`
          : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`}
        <div class="media-shade"></div>
        <div class="post-card-content">
          <span class="post-location">${acEsc(post.area)}</span>
          <h3>${acEsc(post.title)}</h3>
          <p>${acEsc(post.owner)}</p>
        </div>
      </article>
    `).join("");
  }

  const local = document.getElementById("localTrack");
  const currentArea = window.areaConnectCurrentProfile
    ? acArea(window.areaConnectCurrentProfile)
    : "";

  const localPosts = posts.filter(post =>
    post.area && currentArea &&
    post.area.toLowerCase().includes(currentArea.toLowerCase())
  );

  if (local && localPosts.length) {
    local.innerHTML = localPosts.map(post => `
      <article class="local-post" data-ac-db-post="${post.id}">
        ${post.video
          ? `<video src="${acEsc(post.image)}" muted loop playsinline preload="metadata"></video>`
          : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`}
        <div class="media-shade"></div>
        <div class="local-post-content">
          <span class="local-post-location">${acEsc(post.area)}</span>
          <h3>${acEsc(post.title)}</h3>
          <p>${acEsc(post.owner)}</p>
        </div>
      </article>
    `).join("");
  }
}

function acOpenPost(postId) {
  const row = acPosts.rows.find(item => String(item.id) === String(postId));
  if (!row) return;

  const post = acPostObject(row);
  const body = document.getElementById("modalBody");
  const overlay = document.getElementById("modalOverlay");

  if (!body || !overlay) return;

  body.innerHTML = `
    <span class="section-kicker">${acEsc(post.area)}</span>
    <h2>${acEsc(post.title)}</h2>
    <div class="post-modal-media">
      ${post.video
        ? `<video src="${acEsc(post.image)}" controls playsinline></video>`
        : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`}
    </div>
    <p>${acEsc(post.description)}</p>
    <p><b>${acEsc(post.owner)}</b></p>
  `;

  overlay.classList.remove("hidden");
}

function acCreatePost() {
  const body = document.getElementById("modalBody");
  const overlay = document.getElementById("modalOverlay");
  if (!body || !overlay) return;

  body.innerHTML = `
    <h2>Create a post</h2>
    <p>Share a product, service, project picture or business video.</p>

    <label>Post title</label>
    <input id="acNewPostTitle" placeholder="What are you sharing?">

    <label>Description</label>
    <textarea id="acNewPostDescription"
      placeholder="Tell visitors about this post..."></textarea>

    <label>Choose a picture or video</label>
    <input id="acNewPostFile" type="file" accept="image/*,video/*">

    <div id="acNewPostPreview" class="ac-preview" hidden></div>

    <button class="primary-button" id="acPublishPost">
      Publish post
    </button>
    <p id="acPublishStatus"></p>
  `;

  overlay.classList.remove("hidden");

  const fileInput = document.getElementById("acNewPostFile");
  const preview = document.getElementById("acNewPostPreview");

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) {
      preview.hidden = true;
      preview.innerHTML = "";
      return;
    }

    if (!file.type.startsWith("image/") &&
        !file.type.startsWith("video/")) {
      alert("Please choose an image or video.");
      fileInput.value = "";
      return;
    }

    const url = URL.createObjectURL(file);
    preview.hidden = false;
    preview.innerHTML = file.type.startsWith("video/")
      ? `<video src="${url}" controls playsinline></video>`
      : `<img src="${url}" alt="Post preview">`;
  });

  document.getElementById("acPublishPost").addEventListener("click", async () => {
    const button = document.getElementById("acPublishPost");
    const status = document.getElementById("acPublishStatus");
    const title = document.getElementById("acNewPostTitle").value.trim();
    const description = document.getElementById("acNewPostDescription").value.trim();
    const file = fileInput.files?.[0];

    if (!title) {
      status.textContent = "Please enter a post title.";
      return;
    }

    if (!file) {
      status.textContent = "Please choose a picture or video.";
      return;
    }

    if (!acPosts.user) {
      status.textContent = "Please sign in again before publishing.";
      return;
    }

    button.disabled = true;
    status.textContent = "Uploading your post…";

    const supabase = window.areaConnectSupabase;
    const user = acPosts.user;
    const profile = window.areaConnectCurrentProfile || {};
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${user.id}/${Date.now()}-${safeName}`;
    const mediaType = file.type.startsWith("video/") ? "video" : "image";

    try {
      const { error: uploadError } = await supabase.storage
        .from("area-connect-posts")
        .upload(path, file, {
          contentType: file.type,
          upsert: false
        });

      if (uploadError) throw uploadError;

      status.textContent = "Saving your post…";

      const businessName =
        profile.business_name ||
        profile.full_name ||
        profile.username ||
        user.email ||
        "Area Connect business";

      const area = acArea(profile) || profile.area_name || "";

      const { data, error: insertError } = await supabase
        .from("posts")
        .insert({
          user_id: user.id,
          business_name: businessName,
          title,
          description,
          area,
          media_path: path,
          media_type: mediaType
        })
        .select()
        .single();

      if (insertError) throw insertError;

      acPosts.rows.unshift(data);
      acPosts.ready = true;

      overlay.classList.add("hidden");
      acRenderOwnProfile();
      acRenderFeeds();

      status.textContent = "";
      if (typeof window.toast === "function") {
        window.toast("Your post has been published successfully.");
      } else {
        alert("Your post has been published successfully.");
      }
    } catch (error) {
      console.error("Area Connect post publishing error:", error);
      status.textContent = "Publishing failed: " + (error.message || "Please try again.");
      button.disabled = false;
    }
  });
}

/* Intercept the existing post buttons before the old demo handler. */
document.addEventListener("click", event => {
  const createButton = event.target.closest(
    "#createPostButton, [data-profile-action='post']"
  );

  if (createButton) {
    event.preventDefault();
    event.stopImmediatePropagation();
    acCreatePost();
    return;
  }

  const postCard = event.target.closest("[data-ac-db-post]");
  if (postCard) {
    event.preventDefault();
    event.stopImmediatePropagation();
    acOpenPost(postCard.dataset.acDbPost);
  }
}, true);

/* Refresh posts whenever authentication loads a profile. */
window.addEventListener("areaConnectProfileReady", async () => {
  try {
    await acLoadPosts();
  } catch (error) {
    console.error("Could not load Area Connect posts:", error);
    if (typeof window.toast === "function") {
      window.toast("Could not load posts. Please refresh.");
    }
  }
});

/* Handle a page opened with an existing signed-in session. */
(async () => {
  for (let attempt = 0; attempt < 30; attempt++) {
    if (window.areaConnectCurrentUser && window.areaConnectCurrentProfile) {
      try {
        await acLoadPosts();
      } catch (error) {
        console.error("Initial post loading failed:", error);
      }
      break;
    }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
})();
