
/* AREA CONNECT — DATABASE POSTS AND VIDEO PREVIEWS */

const acPosts = {
  rows: [],
  user: null,
  profile: null,
  previewObserver: null
};

const AC_BUCKET = "area-connect-posts";

const acEsc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;",
  '"': "&quot;", "'": "&#39;"
}[c]));

function acArea(profile = {}) {
  return [
    profile.area_name,
    profile.town_city || profile.towns,
    profile.district_lga || profile.district,
    profile.state_region || profile.state,
    profile.country
  ].filter(Boolean).join(", ");
}

function acPublicUrl(path) {
  if (!path) return "";
  return window.areaConnectSupabase.storage
    .from(AC_BUCKET).getPublicUrl(path).data.publicUrl;
}

function acPostObject(row) {
  return {
    id: row.id,
    title: row.title || "",
    description: row.description || "",
    owner: row.business_name || "Area Connect business",
    area: row.area || "",
    image: acPublicUrl(row.media_path),
    thumbnail: acPublicUrl(row.thumbnail_path),
    video: row.media_type === "video",
    createdAt: row.created_at
  };
}

/* Generate a thumbnail from the selected video. */
function acCaptureThumbnail(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    let finished = false;

    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    function finish(blob) {
      if (finished) return;
      finished = true;
      URL.revokeObjectURL(url);
      video.removeAttribute("src");
      video.load();
      resolve(blob || null);
    }

    function capture() {
      try {
        const canvas = document.createElement("canvas");
        const w = video.videoWidth || 640;
        const h = video.videoHeight || 360;
        const scale = Math.min(1, 960 / Math.max(w, h));

        canvas.width = Math.round(w * scale);
        canvas.height = Math.round(h * scale);

        const context = canvas.getContext("2d");
        if (!context) return finish(null);

        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => finish(blob), "image/jpeg", 0.85);
      } catch (_) {
        finish(null);
      }
    }

    video.addEventListener("loadeddata", () => {
      try {
        video.currentTime = Math.min(
          0.5,
          Math.max(0, (video.duration || 1) * 0.08)
        );
      } catch (_) {
        capture();
      }
    }, { once: true });

    video.addEventListener("seeked", capture, { once: true });
    video.addEventListener("error", () => finish(null), { once: true });

    video.src = url;
    video.load();

    setTimeout(() => {
      if (video.readyState >= 2) capture();
      else finish(null);
    }, 12000);
  });
}

/* Video card: show poster and play a short preview. */
function acVideoMarkup(post, controls = false) {
  return `
    <video
      src="${acEsc(post.image)}"
      ${post.thumbnail ? `poster="${acEsc(post.thumbnail)}"` : ""}
      ${controls ? "controls" : ""}
      muted
      playsinline
      preload="auto"
      ${controls ? "" : 'data-ac-db-preview'}
    ></video>
  `;
}

/* Restore the existing short preview behavior. */
function acStartDbPreviews() {
  if (acPosts.previewObserver) {
    acPosts.previewObserver.disconnect();
  }

  const videos = document.querySelectorAll(
    "video[data-ac-db-preview]"
  );

  if (!("IntersectionObserver" in window)) return;

  acPosts.previewObserver = new IntersectionObserver(entries => {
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
              try { video.currentTime = 0; } catch (_) {}
            }, 3000);
          }).catch(() => {});
        }
      } else {
        clearTimeout(video.acPreviewTimer);
        video.pause();
        try { video.currentTime = 0; } catch (_) {}
      }
    });
  }, { threshold: 0.55 });

  videos.forEach(video => acPosts.previewObserver.observe(video));
}

function acRenderOwnProfile() {
  const userId = acPosts.user?.id;
  if (!userId) return;

  const posts = acPosts.rows
    .filter(row => row.user_id === userId)
    .map(acPostObject);

  const rail = document.getElementById("galleryThumbnails");
  const viewer = document.getElementById("galleryViewer");

  ["profilePostCount", "galleryCount"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(posts.length);
  });

  if (rail) {
    rail.innerHTML = posts.length
      ? posts.map((post, index) => `
        <div class="gallery-thumbnail ${index === 0 ? "active" : ""}"
             data-ac-own-post="${index}" role="button" tabindex="0">
          ${post.video
            ? `${post.thumbnail
                ? `<img src="${acEsc(post.thumbnail)}" alt="${acEsc(post.title)}">`
                : acVideoMarkup(post)}
              <span class="ac-video-label">▶</span>`
            : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`
          }
          <span>${acEsc(post.title)}</span>
        </div>
      `).join("")
      : '<p class="gallery-empty">Your published posts will appear here.</p>';
  }

  function showPost(post) {
    if (!viewer || !post) return;

    viewer.innerHTML = `
      <div class="media-frame">
        ${post.video
          ? acVideoMarkup(post, true)
          : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`
        }
      </div>
      <div class="stage-caption">
        <strong>${acEsc(post.title)}</strong>
        <small>${acEsc(post.area)} · ${acEsc(post.description)}</small>
      </div>
    `;
  }

  showPost(posts[0]);

  rail?.querySelectorAll("[data-ac-own-post]").forEach(button => {
    button.addEventListener("click", () => {
      rail.querySelectorAll(".gallery-thumbnail")
        .forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      showPost(posts[Number(button.dataset.acOwnPost)]);
    });
  });

  acStartDbPreviews();
}

function acRenderCard(post, local = false) {
  return `
    <article class="${local ? "local-post" : "post-card"}"
             data-ac-db-post="${post.id}">
      ${post.video
        ? acVideoMarkup(post)
        : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`
      }
      <div class="media-shade"></div>
      <div class="${local ? "local-post-content" : "post-card-content"}">
        <span class="${local ? "local-post-location" : "post-location"}">
          ${acEsc(post.area)}
        </span>
        <h3>${acEsc(post.title)}</h3>
        <p>${acEsc(post.owner)}</p>
      </div>
    </article>
  `;
}

function acRenderFeeds() {
  const posts = acPosts.rows.map(acPostObject);

  const explore = document.getElementById("exploreTrack");
  if (explore && posts.length) {
    explore.innerHTML = posts.map(post => acRenderCard(post)).join("");
  }

  const local = document.getElementById("localTrack");
  const currentArea = (
    window.areaConnectCurrentProfile?.area_name ||
    document.getElementById("currentArea")?.textContent ||
    ""
  ).trim().toLowerCase();

  const localPosts = posts.filter(post => {
    const postArea = post.area.toLowerCase();
    return postArea && currentArea &&
      (postArea.includes(currentArea) || currentArea.includes(postArea));
  });

  if (local && localPosts.length) {
    local.innerHTML = localPosts
      .map(post => acRenderCard(post, true)).join("");
  }

  acStartDbPreviews();
}

function acOpenPost(id) {
  const row = acPosts.rows.find(item => String(item.id) === String(id));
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
        ? acVideoMarkup(post, true)
        : `<img src="${acEsc(post.image)}" alt="${acEsc(post.title)}">`
      }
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

    <button class="primary-button" id="acPublishPost">Publish post</button>
    <p id="acPublishStatus"></p>
  `;

  overlay.classList.remove("hidden");

  const fileInput = document.getElementById("acNewPostFile");
  const preview = document.getElementById("acNewPostPreview");
  let previewUrl = "";

  fileInput.addEventListener("change", async () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = "";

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

    preview.hidden = false;
    previewUrl = URL.createObjectURL(file);

    if (file.type.startsWith("video/")) {
      preview.innerHTML = `
        <video src="${previewUrl}" controls muted playsinline
               preload="auto"></video>
        <p>Preparing video thumbnail…</p>
      `;

      const thumbnail = await acCaptureThumbnail(file);

      if (thumbnail && preview.isConnected) {
        const imageUrl = URL.createObjectURL(thumbnail);
        const img = document.createElement("img");
        img.className = "ac-upload-thumbnail";
        img.src = imageUrl;
        img.alt = "Selected video thumbnail";
        preview.insertBefore(img, preview.firstChild);
        preview.querySelector("p").textContent = "Video preview ready";
      } else if (preview.isConnected) {
        preview.querySelector("p").textContent =
          "Video selected. Preview is available above.";
      }
    } else {
      preview.innerHTML = `
        <img src="${previewUrl}" alt="Selected post preview">
      `;
    }
  });

  document.getElementById("acPublishPost")
    .addEventListener("click", async () => {
      const button = document.getElementById("acPublishPost");
      const status = document.getElementById("acPublishStatus");

      const title = document.getElementById("acNewPostTitle")
        .value.trim();

      const description = document.getElementById("acNewPostDescription")
        .value.trim();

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
      status.textContent = "Preparing your post…";

      const supabase = window.areaConnectSupabase;
      const user = acPosts.user;
      const profile = window.areaConnectCurrentProfile || {};

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const stamp = Date.now();
      const mediaPath = `${user.id}/${stamp}-${safeName}`;
      const isVideo = file.type.startsWith("video/");
      let thumbnailPath = null;
      let uploadedMedia = false;

      try {
        let thumbnailBlob = null;

        if (isVideo) {
          thumbnailBlob = await acCaptureThumbnail(file);
        }

        status.textContent = "Uploading your post…";

        const { error: uploadError } = await supabase.storage
          .from(AC_BUCKET)
          .upload(mediaPath, file, {
            contentType: file.type,
            upsert: false
          });

        if (uploadError) throw uploadError;
        uploadedMedia = true;

        if (thumbnailBlob) {
          thumbnailPath = `${user.id}/thumbnails/${stamp}-preview.jpg`;

          const { error: thumbnailError } = await supabase.storage
            .from(AC_BUCKET)
            .upload(thumbnailPath, thumbnailBlob, {
              contentType: "image/jpeg",
              upsert: false
            });

          if (thumbnailError) {
            console.warn("Thumbnail upload failed:", thumbnailError);
            thumbnailPath = null;
          }
        }

        status.textContent = "Saving your post…";

        const businessName =
          profile.business_name ||
          profile.full_name ||
          profile.username ||
          user.email ||
          "Area Connect business";

        const { data, error } = await supabase
          .from("posts")
          .insert({
            user_id: user.id,
            business_name: businessName,
            title,
            description,
            area: acArea(profile),
            media_path: mediaPath,
            thumbnail_path: thumbnailPath,
            media_type: isVideo ? "video" : "image"
          })
          .select()
          .single();

        if (error) throw error;

        acPosts.rows.unshift(data);

        overlay.classList.add("hidden");
        acRenderOwnProfile();
        acRenderFeeds();

        if (typeof window.toast === "function") {
          window.toast("Your post has been published successfully.");
        }
      } catch (error) {
        console.error("Area Connect publishing error:", error);

        if (uploadedMedia) {
          status.textContent =
            "The media uploaded, but saving the post failed: " +
            (error.message || "Please try again.");
        } else {
          status.textContent =
            "Publishing failed: " + (error.message || "Please try again.");
        }

        button.disabled = false;
      }
    });
}

/* Intercept old demo post handlers. */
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

  const card = event.target.closest("[data-ac-db-post]");

  if (card) {
    event.preventDefault();
    event.stopImmediatePropagation();
    acOpenPost(card.dataset.acDbPost);
  }
}, true);

/* Load posts when the real account profile is ready. */
window.addEventListener("areaConnectProfileReady", acLoadPosts);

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

  acRenderOwnProfile();
  acRenderFeeds();
}

/* Also restore an existing signed-in session after refresh. */
(async () => {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (window.areaConnectCurrentUser &&
        window.areaConnectCurrentProfile) {
      await acLoadPosts();
      break;
    }

    await new Promise(resolve => setTimeout(resolve, 250));
  }
})();
