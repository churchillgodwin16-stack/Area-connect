
/*
  AREA CONNECT — POSTS, PREVIEWS AND AREA SEARCH
  Complete replacement for area-connect-posts.js

  Keeps the existing script.js countdown and billboard rotation untouched.
*/
(() => {
  "use strict";

  const BUCKET = "area-connect-posts";
  const ROTATE_MS = 8500;
  const VIDEO_PREVIEW_MS = 4500;
  const MAX_VIDEO_DURATION_SECONDS = 180;
  const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
  const RESUMABLE_UPLOAD_THRESHOLD = 6 * 1024 * 1024;
  const $ = id => document.getElementById(id);

  const state = {
    rows: [],
    areas: [],
    areasReady: false,
    user: null,
    profile: null,
    selectedArea: "",
    timers: {},
    observers: {},
    previewTimers: new WeakMap(),
    interests: {},
    loading: false
  };

  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  const normalize = value => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

  function profileLocation(profile = state.profile || {}) {
    return [
      profile.area_name,
      profile.town_city || profile.towns,
      profile.district_lga || profile.district,
      profile.state_region || profile.state,
      profile.country
    ].filter(Boolean).join(", ");
  }

  function getSelectedArea() {
    return state.selectedArea ||
      $("myAreaName")?.textContent?.trim() ||
      profileLocation() ||
      "";
  }

  function saveSelectedArea(value) {
    state.selectedArea = String(value || "").trim();

    try {
      localStorage.setItem("acSelectedBrowsingArea", state.selectedArea);
    } catch {}

    if ($("currentArea")) $("currentArea").textContent = state.selectedArea;
    if ($("myAreaName")) $("myAreaName").textContent = state.selectedArea;
    window.areaConnectSetCurrentArea?.(state.selectedArea);
  }

  function postAreaMatches(postArea, selectedArea) {
    const post = normalize(postArea);
    const selected = normalize(selectedArea);

    if (!post || !selected) return false;
    // Area records are selected by their complete geographical hierarchy.
    // Never use fuzzy word matching: two communities can share a name.
    return post === selected;
  }

  function localMatch(post) {
    return postAreaMatches(post.area, getSelectedArea());
  }

  function storageUrl(path) {
    if (!path || !window.areaConnectSupabase) return "";
    const result = window.areaConnectSupabase.storage
      .from(BUCKET)
      .getPublicUrl(path);
    return result?.data?.publicUrl || "";
  }

  function mapPost(row) {
    return {
      id: String(row.id),
      userId: row.user_id,
      title: row.title || "Business update",
      description: row.description || "",
      owner: row.business_name || "Area Connect business",
      area: row.area || "",
      image: storageUrl(row.media_path),
      thumbnail: storageUrl(row.thumbnail_path),
      video: row.media_type === "video" || /\.(mp4|mov|m4v|webm|ogv)$/i.test(row.media_path || ""),
      createdAt: row.created_at || new Date().toISOString(),
      likes: Number(row.likes || 0)
    };
  }

  function postAge(post) {
    const time = new Date(post.createdAt).getTime();
    if (!Number.isFinite(time)) return 9999;
    return Math.max(0, (Date.now() - time) / 3600000);
  }

  function loadInterests() {
    try {
      state.interests = JSON.parse(
        localStorage.getItem("acPostInterests") || "{}"
      ) || {};
    } catch {
      state.interests = {};
    }
  }

  function recordInterest(post) {
    const key = normalize(post.owner + " " + post.title).slice(0, 100);
    state.interests[key] = Math.min(12, (state.interests[key] || 0) + 1);

    try {
      localStorage.setItem(
        "acPostInterests",
        JSON.stringify(state.interests)
      );
    } catch {}
  }

  function score(post, mode) {
    const text = normalize(post.title + " " + post.description + " " + post.owner);
    const profile = state.profile || {};
    const age = postAge(post);
    const freshness = Math.max(0, 20 - Math.log2(age + 1) * 3.2);

    const categories = Array.isArray(profile.categories)
      ? profile.categories.join(" ")
      : "";

    const profileWords = normalize(
      (profile.profession || "") + " " +
      (profile.business_description || "") + " " +
      categories
    ).split(" ").filter(word => word.length > 3);

    const relevance = profileWords.filter(word => text.includes(word)).length * 2;
    const interest = Object.entries(state.interests).reduce(
      (total, [key, value]) => total + (key && text.includes(key) ? value * 1.5 : 0),
      0
    );

    const nearby = localMatch(post);
    const locationScore = mode === "local"
      ? (nearby ? 35 : -30)
      : (nearby ? 7 : 0);

    const engagement = Math.min(
      8,
      Math.log2(Math.max(0, post.likes) + 1) * 2
    );

    return freshness + relevance + interest + locationScore +
      engagement - (post.userId === state.user?.id ? 1.5 : 0);
  }

  function rankedPosts(mode) {
    let posts = state.rows.map(mapPost).filter(post => post.image);

    if (mode === "local") {
      posts = posts.filter(localMatch);
    }

    posts.sort((a, b) => score(b, mode) - score(a, mode));

    const usedOwners = new Set();
    const recent = new Set((state.last?.[mode] || []).slice(-5));
    const result = [];

    while (posts.length) {
      let bestIndex = 0;
      let bestScore = -Infinity;

      posts.forEach((post, index) => {
        let value = score(post, mode);
        if (usedOwners.has(post.owner)) value -= 18;
        if (recent.has(post.id)) value -= 12;

        if (value > bestScore) {
          bestScore = value;
          bestIndex = index;
        }
      });

      const chosen = posts.splice(bestIndex, 1)[0];
      result.push(chosen);
      usedOwners.add(chosen.owner);
    }

    state.last = state.last || {};
    state.last[mode] = result.map(post => post.id).slice(-12);
    return result;
  }

  function cardMarkup(post, mode) {
    const local = mode === "local";
    const cardClass = local ? "local-post" : "post-card";
    const contentClass = local ? "local-post-content" : "post-card-content";
    const locationClass = local ? "local-post-location" : "post-location";

    const media = post.video
      ? `
        <video
          src="${esc(post.image)}"
          ${post.thumbnail ? `poster="${esc(post.thumbnail)}"` : ""}
          muted
          playsinline
          webkit-playsinline
          preload="metadata"
          data-ac-feed-video
        ></video>
        <span class="ac-video-label">▶ Video</span>
      `
      : `<img src="${esc(post.image)}" alt="${esc(post.title)}" loading="lazy">`;

    return `
      <article
        class="${cardClass}"
        data-ac-db-post="${esc(post.id)}"
        data-ac-feed-card="${mode}"
        role="button"
        tabindex="0"
      >
        ${media}
        <div class="media-shade"></div>
        <div class="${contentClass}">
          <span class="${locationClass}">${esc(post.area)}</span>
          <h3>${esc(post.title)}</h3>
          <p>${esc(post.owner)}</p>
        </div>
      </article>
    `;
  }

  function stopRotation(mode) {
    if (state.timers[mode]) {
      clearInterval(state.timers[mode]);
      delete state.timers[mode];
    }
  }

  function pauseVideo(video) {
    if (!video) return;
    const timer = state.previewTimers.get(video);
    if (timer) clearTimeout(timer);
    state.previewTimers.delete(video);

    try {
      video.pause();
      video.currentTime = 0;
    } catch {}
  }

  function stopOtherFeedVideos(currentVideo) {
    document.querySelectorAll("[data-ac-feed-video], [data-ac-gallery-video]").forEach(video => {
      if (video !== currentVideo) pauseVideo(video);
    });
  }

  function playShortPreview(video) {
    if (!video || !video.isConnected || document.hidden) return;

    stopOtherFeedVideos(video);

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    try {
      video.currentTime = 0;
    } catch {}

    const playResult = video.play();

    if (playResult && typeof playResult.then === "function") {
      playResult.then(() => {
        const oldTimer = state.previewTimers.get(video);
        if (oldTimer) clearTimeout(oldTimer);

        const timer = setTimeout(() => {
          pauseVideo(video);
        }, VIDEO_PREVIEW_MS);

        state.previewTimers.set(video, timer);
      }).catch(error => {
        // iOS may block autoplay until the visitor interacts with the page.
        console.debug("Muted preview could not autoplay:", error);
      });
    }
  }

  function observeFeedVideos() {
    ["explore", "local"].forEach(mode => {
      const track = $(mode === "local" ? "localTrack" : "exploreTrack");
      if (!track) return;

      if (state.observers[mode]) {
        state.observers[mode].disconnect();
      }

      if (!("IntersectionObserver" in window)) {
        const videos = [...track.querySelectorAll("[data-ac-feed-video]")];
        if (videos[0]) playShortPreview(videos[0]);
        return;
      }

      state.observers[mode] = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const video = entry.target;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            playShortPreview(video);
          } else {
            pauseVideo(video);
          }
        });
      }, {
        threshold: [0, 0.5, 0.75]
      });

      track.querySelectorAll("[data-ac-feed-video]").forEach(video => {
        state.observers[mode].observe(video);
      });
    });
  }

  function observeGalleryVideos() {
    const rail = $("galleryThumbnails");
    if (!rail) return;
    if (state.observers.gallery) state.observers.gallery.disconnect();
    const videos = [...rail.querySelectorAll("[data-ac-gallery-video]")];
    if (!videos.length) return;
    if (!("IntersectionObserver" in window)) {
      if (videos[0]) playShortPreview(videos[0]);
      return;
    }
    state.observers.gallery = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) playShortPreview(entry.target);
        else pauseVideo(entry.target);
      });
    }, { threshold: [0, 0.35, 0.6] });
    videos.forEach(video => state.observers.gallery.observe(video));
  }

  function updateDots(view, id) {
    const dots = $(id);
    if (!view || !dots) return;

    const cards = [...view.querySelectorAll("[data-ac-feed-card]")];
    if (!cards.length) {
      dots.innerHTML = "";
      return;
    }

    let activeIndex = 0;
    let smallestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - view.scrollLeft);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        activeIndex = index;
      }
    });

    const visibleCount = Math.min(12, cards.length);
    dots.innerHTML = Array.from({ length: visibleCount }, (_, index) => `
      <span class="carousel-dot ${index === Math.min(activeIndex, 11) ? "active" : ""}"></span>
    `).join("");
  }

  function startRotation(mode) {
    stopRotation(mode);

    const track = $(mode === "local" ? "localTrack" : "exploreTrack");
    const view = track?.parentElement;
    if (!track || !view) return;

    let userIsScrolling = false;
    let resumeTimer = null;

    const pauseForUser = () => {
      userIsScrolling = true;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        userIsScrolling = false;
      }, 5000);
    };

    view.addEventListener("touchstart", pauseForUser, { passive: true });
    view.addEventListener("pointerdown", pauseForUser, { passive: true });
    view.addEventListener("wheel", pauseForUser, { passive: true });

    view.addEventListener("scroll", () => {
      updateDots(view, mode === "local" ? "localDots" : "exploreDots");
    }, { passive: true });

    const firstVideo = track.querySelector("[data-ac-feed-video]");
    if (firstVideo) {
      setTimeout(() => {
        if (firstVideo.isConnected) playShortPreview(firstVideo);
      }, 500);
    }

    state.timers[mode] = setInterval(() => {
      if (document.hidden || userIsScrolling) return;

      const cards = [...track.querySelectorAll("[data-ac-feed-card]")];
      if (cards.length < 2) return;

      let current = 0;
      let distance = Infinity;

      cards.forEach((card, index) => {
        const nextDistance = Math.abs(card.offsetLeft - view.scrollLeft);
        if (nextDistance < distance) {
          distance = nextDistance;
          current = index;
        }
      });

      const next = (current + 1) % cards.length;

      view.scrollTo({
        left: cards[next].offsetLeft,
        behavior: "smooth"
      });

      setTimeout(() => {
        const video = cards[next]?.querySelector("[data-ac-feed-video]");
        if (video) playShortPreview(video);
        updateDots(view, mode === "local" ? "localDots" : "exploreDots");
      }, 550);
    }, ROTATE_MS);
  }

  function renderFeed(mode) {
    const track = $(mode === "local" ? "localTrack" : "exploreTrack");
    if (!track) return;

    const posts = rankedPosts(mode);

    if (posts.length) {
      track.innerHTML = posts.map(post => cardMarkup(post, mode)).join("");
    } else {
      track.innerHTML = `
        <div class="ac-feed-empty">
          ${
            mode === "local"
              ? `No posts have been published in <strong>${esc(getSelectedArea())}</strong> yet. Search another area or explore posts from everywhere.`
              : "There are no published business posts to explore yet."
          }
        </div>
      `;
    }

    const view = track.parentElement;
    if (view) view.scrollTo({ left: 0, behavior: "auto" });

    updateDots(view, mode === "local" ? "localDots" : "exploreDots");
    startRotation(mode);
    observeFeedVideos();
  }

  function renderFeeds() {
    renderFeed("explore");
    renderFeed("local");
  }

  function ownPosts() {
    return state.rows
      .filter(row => row.user_id === state.user?.id)
      .map(mapPost);
  }

  function postViewer(post) {
    return `
      <div class="media-frame">
        ${
          post.video
            ? `
              <video
                src="${esc(post.image)}"
                ${post.thumbnail ? `poster="${esc(post.thumbnail)}"` : ""}
                controls
                playsinline
                webkit-playsinline
                preload="metadata"
              ></video>
            `
            : `<img src="${esc(post.image)}" alt="${esc(post.title)}">`
        }
      </div>
      <div class="stage-caption">
        <strong>${esc(post.title)}</strong>
        <small>${esc(post.area)} · ${esc(post.description)}</small>
      </div>
    `;
  }

  function renderProfileGallery() {
    const posts = ownPosts();
    const rail = $("galleryThumbnails");
    const stage = $("galleryViewer");

    ["profilePostCount", "galleryCount"].forEach(id => {
      if ($(id)) $(id).textContent = String(posts.length);
    });

    if (rail) {
      rail.innerHTML = posts.length
        ? posts.map((post, index) => `
            <div
              class="gallery-thumbnail ${index === 0 ? "active" : ""}"
              data-ac-profile-post="${index}"
              role="button"
              tabindex="0"
            >
              ${
                post.video
                  ? `
                    <video
                      src="${esc(post.image)}"
                      ${post.thumbnail ? `poster="${esc(post.thumbnail)}"` : ""}
                      muted
                      playsinline
                      webkit-playsinline
                      preload="auto"
                      data-ac-gallery-video
                    ></video>
                    <span class="ac-video-label">▶</span>
                  `
                  : `<img src="${esc(post.image)}" alt="${esc(post.title)}">`
              }
              <span>${esc(post.title)}</span>
            </div>
          `).join("")
        : "<p>No posts available yet. Create your first post.</p>";
    }

    if (stage) {
      stage.innerHTML = posts.length
        ? postViewer(posts[0])
        : '<div class="gallery-empty">Your published posts will appear here.</div>';
    }

    observeGalleryVideos();
  }

  function showSelectedProfilePost(index, thumbnailElement) {
    const posts = ownPosts();
    const post = posts[index];
    if (!post || !$("galleryViewer")) return;

    document.querySelectorAll("#galleryThumbnails .gallery-thumbnail")
      .forEach(element => element.classList.remove("active"));

    thumbnailElement?.classList.add("active");
    $("galleryViewer").innerHTML = postViewer(post);
  }

  function makeVideoThumbnail(file, videoElement) {
    return new Promise(resolve => {
      let finished = false;
      let seekStarted = false;
      const timeout = setTimeout(() => done(null), 15000);

      const done = blob => {
        if (finished) return;
        finished = true;
        clearTimeout(timeout);
        resolve(blob || null);
      };

      const capture = () => {
        if (finished) return;
        if (videoElement.readyState < 2) {
          videoElement.addEventListener("loadeddata", capture, { once: true });
          return;
        }
        try {
          const width = videoElement.videoWidth;
          const height = videoElement.videoHeight;
          if (!width || !height) return done(null);
          const canvas = document.createElement("canvas");
          canvas.width = Math.min(720, width);
          canvas.height = Math.max(1, Math.round(canvas.width * height / width));
          const context = canvas.getContext("2d");
          if (!context) return done(null);
          context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(blob => done(blob), "image/jpeg", 0.84);
        } catch (error) {
          console.warn("Could not generate video thumbnail:", error);
          done(null);
        }
      };

      const seekToFrame = () => {
        if (finished || seekStarted || videoElement.readyState < 1) return;
        seekStarted = true;
        const duration = Number(videoElement.duration);
        const frameTime = Number.isFinite(duration) && duration > 0
          ? Math.min(0.25, duration / 3)
          : 0;
        if (Math.abs((videoElement.currentTime || 0) - frameTime) < 0.03 && videoElement.readyState >= 2) {
          capture();
          return;
        }
        videoElement.addEventListener("seeked", capture, { once: true });
        try {
          videoElement.currentTime = frameTime;
        } catch {
          if (videoElement.readyState >= 2) capture();
        }
      };

      videoElement.addEventListener("loadedmetadata", seekToFrame, { once: true });
      videoElement.addEventListener("loadeddata", seekToFrame, { once: true });
      videoElement.addEventListener("error", () => done(null), { once: true });
      if (videoElement.readyState >= 1) seekToFrame();
    });
  }

  async function uploadVideoResumable(supabase, file, path, onProgress) {
    if (file.size <= RESUMABLE_UPLOAD_THRESHOLD) {
      return supabase.storage.from(BUCKET).upload(path, file, {
        contentType: file.type || "video/mp4",
        cacheControl: "3600",
        upsert: false
      });
    }

    const sessionResult = await supabase.auth.getSession();
    if (sessionResult.error) throw sessionResult.error;
    const accessToken = sessionResult.data.session?.access_token;
    if (!accessToken) throw new Error("Your sign-in session has expired. Please sign in again.");

    let Upload;
    try {
      const tusModule = await import("https://cdn.jsdelivr.net/npm/tus-js-client@4/+esm");
      Upload = tusModule.Upload || tusModule.default?.Upload;
    } catch (error) {
      console.warn("Resumable upload library could not load; trying standard upload:", error);
      return supabase.storage.from(BUCKET).upload(path, file, {
        contentType: file.type || "video/mp4",
        cacheControl: "3600",
        upsert: false
      });
    }

    if (typeof Upload !== "function") {
      throw new Error("The resumable video uploader could not be initialized. Please refresh and try again.");
    }

    const projectUrl = String(supabase.supabaseUrl || "").replace(/\/+$/, "");
    const storageHost = projectUrl.replace(".supabase.co", ".storage.supabase.co");
    const endpoint = storageHost + "/storage/v1/upload/resumable";
    const extension = String(file.name || "").split(".").pop().toLowerCase();
    const inferredTypes = { mov: "video/quicktime", m4v: "video/x-m4v", webm: "video/webm", ogv: "video/ogg" };
    const contentType = file.type || inferredTypes[extension] || "video/mp4";

    return new Promise((resolve, reject) => {
      const upload = new Upload(file, {
        endpoint,
        headers: { authorization: "Bearer " + accessToken, apikey: supabase.supabaseKey },
        metadata: { bucketName: BUCKET, objectName: path, contentType, cacheControl: "3600" },
        chunkSize: RESUMABLE_UPLOAD_THRESHOLD,
        retryDelays: [0, 3000, 5000, 10000, 20000],
        uploadDataDuringCreation: true,
        removeFingerprintOnSuccess: true,
        onError: reject,
        onProgress(bytesUploaded, bytesTotal) {
          const percent = bytesTotal ? Math.round(bytesUploaded / bytesTotal * 100) : 0;
          onProgress?.(percent);
        },
        onSuccess() { resolve({ data: { path }, error: null }); }
      });
      upload.start();
    });
  }

  function openComposer() {
    const body = $("modalBody");
    const overlay = $("modalOverlay");
    if (!body || !overlay) return;

    body.innerHTML = `
      <h2>Create a post</h2>
      <p>Share a product, service, project picture or business video.</p>

      <label for="acNewPostTitle">Post title</label>
      <input id="acNewPostTitle" placeholder="What are you sharing?">

      <label for="acNewPostDescription">Description</label>
      <textarea id="acNewPostDescription" placeholder="Tell visitors about this post..."></textarea>

      <label for="acNewPostFile">Choose a picture or video</label>
      <input
        id="acNewPostFile"
        type="file"
        accept="image/*,video/*"
      >

      <div id="acNewPostPreview" class="ac-preview" hidden>
        <p class="ac-preview-heading">Preview before publishing</p>
        <img id="acNewPostPoster" alt="Selected video thumbnail" hidden>
        <div id="acNewPostMedia"></div>
        <p id="acPreviewFileName"></p>
      </div>

      <button class="primary-button" id="acPublishPost" type="button">
        Publish post
      </button>
      <p id="acPublishStatus" role="status"></p>
    `;

    overlay.classList.remove("hidden");

    const input = $("acNewPostFile");
    const preview = $("acNewPostPreview");
    const mediaBox = $("acNewPostMedia");
    const poster = $("acNewPostPoster");
    let objectUrl = "";
    let posterObjectUrl = "";
    let thumbnailBlob = null;

    const isVideoFile = file => {
      const type = String(file?.type || "").toLowerCase();
      const name = String(file?.name || "").toLowerCase();
      return type.startsWith("video/") || /\.(mp4|mov|m4v|webm|ogv)$/i.test(name);
    };

    const isImageFile = file => {
      const type = String(file?.type || "").toLowerCase();
      const name = String(file?.name || "").toLowerCase();
      return type.startsWith("image/") || /\.(jpg|jpeg|png|gif|webp|heic|heif)$/i.test(name);
    };

    input.addEventListener("change", async () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      if (posterObjectUrl) URL.revokeObjectURL(posterObjectUrl);
      objectUrl = "";
      posterObjectUrl = "";
      thumbnailBlob = null;
      poster.removeAttribute("src");
      mediaBox.innerHTML = "";

      const file = input.files?.[0];
      if (!file) {
        preview.hidden = true;
        poster.hidden = true;
        return;
      }

      objectUrl = URL.createObjectURL(file);
      preview.hidden = false;
      poster.hidden = true;
      $("acPreviewFileName").textContent = file.name;

      // Render the selected media immediately, before metadata or thumbnail work.
      if (isVideoFile(file)) {
        mediaBox.innerHTML = `
          <video
            id="acNewPostVideo"
            src="${objectUrl}"
            controls
            muted
            playsinline
            webkit-playsinline
            preload="auto"
          ></video>
        `;
        const video = $("acNewPostVideo");
        video.load();
        thumbnailBlob = await makeVideoThumbnail(file, video);
        if (thumbnailBlob) {
          posterObjectUrl = URL.createObjectURL(thumbnailBlob);
          poster.src = posterObjectUrl;
          poster.hidden = false;
        }
      } else if (isImageFile(file)) {
        mediaBox.innerHTML = `
          <img src="${objectUrl}" alt="Selected image preview">
        `;
      } else {
        mediaBox.innerHTML = "<p>This file type is not supported. Choose an image or video.</p>";
      }
    });

    $("acPublishPost").addEventListener("click", async () => {
      const button = $("acPublishPost");
      const status = $("acPublishStatus");
      const title = $("acNewPostTitle").value.trim();
      const description = $("acNewPostDescription").value.trim();
      const file = input.files?.[0];
      const supabase = window.areaConnectSupabase;

      if (!title) {
        status.textContent = "Please enter a post title.";
        return;
      }

      if (!file) {
        status.textContent = "Please choose a picture or video.";
        return;
      }

      if (file.size > MAX_UPLOAD_BYTES) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        status.textContent = `This file is ${sizeMb} MB. Your current Supabase Free plan allows up to 50 MB per file. Compress it below 50 MB before uploading.`;
        return;
      }

      if (!state.user || !supabase) {
        status.textContent = "Please sign in again before publishing.";
        return;
      }

      const isVideo = isVideoFile(file);
      if (!isVideo && !isImageFile(file)) {
        status.textContent = "Choose a supported picture or video file.";
        return;
      }
      if (isVideo) {
        const selectedVideo = $("acNewPostVideo");
        if (!selectedVideo) {
          status.textContent = "The video preview could not be opened. Please choose the video again.";
          return;
        }
        if (!Number.isFinite(selectedVideo.duration)) {
          status.textContent = "The video is still loading. Wait for its preview, then publish again.";
          return;
        }
        if (selectedVideo.duration > MAX_VIDEO_DURATION_SECONDS) {
          status.textContent = "Videos can be up to 3 minutes long for now.";
          return;
        }
      }

      const profile = window.areaConnectCurrentProfile || state.profile || {};
      const selectedArea = getSelectedArea();

      if (!state.areasReady) {
        status.textContent = "The area directory is still loading. Please try again shortly.";
        return;
      }

      const selectedAreaRecord = state.areas.find(area =>
        normalize(areaLabel(area)) === normalize(selectedArea)
      );

      if (!selectedArea || !selectedAreaRecord) {
        status.textContent = "Choose a registered area before publishing. Your registration area is only the starting area.";
        return;
      }

      button.disabled = true;
      status.textContent = "Preparing your post…";

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `${state.user.id}/${Date.now()}-${safeName}`;
      let thumbnailPath = null;

      try {
        status.textContent = "Uploading your media…";

        let upload;
        if (isVideo) {
          status.textContent = "Preparing secure video upload…";
          upload = await uploadVideoResumable(supabase, file, path, percent => {
            status.textContent = "Uploading your video… " + percent + "%";
          });
        } else {
          upload = await supabase.storage.from(BUCKET).upload(path, file, {
            contentType: file.type || "image/jpeg",
            cacheControl: "3600",
            upsert: false
          });
        }

        if (upload.error) throw upload.error;

        if (isVideo && thumbnailBlob) {
          const thumbPath =
            `${state.user.id}/thumbnails/${Date.now()}.jpg`;

          const thumbUpload = await supabase.storage
            .from(BUCKET)
            .upload(thumbPath, thumbnailBlob, {
              contentType: "image/jpeg",
              upsert: false
            });

          if (!thumbUpload.error) {
            thumbnailPath = thumbPath;
          } else {
            console.warn("Video thumbnail upload failed:", thumbUpload.error);
          }
        }

        const businessName =
          profile.business_name ||
          profile.full_name ||
          profile.username ||
          state.user.email ||
          "Area Connect business";

        status.textContent = "Publishing your post…";

        const inserted = await supabase
          .from("posts")
          .insert({
            user_id: state.user.id,
            business_name: businessName,
            title,
            description,
            area: selectedArea,
            media_path: path,
            thumbnail_path: thumbnailPath,
            media_type: isVideo ? "video" : "image"
          })
          .select()
          .single();

        if (inserted.error) throw inserted.error;

        state.rows.unshift(inserted.data);
        state.profile = profile;

        renderProfileGallery();
        renderFeeds();

        if (objectUrl) {
          URL.revokeObjectURL(objectUrl);
          objectUrl = "";
        }
        if (posterObjectUrl) {
          URL.revokeObjectURL(posterObjectUrl);
          posterObjectUrl = "";
        }

        overlay.classList.add("hidden");

        if (typeof window.toast === "function") {
          window.toast("Your post has been published successfully.");
        } else {
          alert("Your post has been published successfully.");
        }
      } catch (error) {
        console.error("Post publishing failed:", error);
        const message = String(error?.message || "Please try again.");
        status.textContent = /size|limit|payload too large|entity too large/i.test(message)
          ? "Upload blocked by your Supabase Storage file-size limit. The app now allows videos up to 3 minutes, but the project and area-connect-posts bucket must also allow this file size."
          : "Publishing failed: " + message;
        button.disabled = false;
      }
    });
  }

  function openPost(postId) {
    const row = state.rows.find(item => String(item.id) === String(postId));
    if (!row) return;

    const post = mapPost(row);
    const body = $("modalBody");
    const overlay = $("modalOverlay");
    if (!body || !overlay) return;

    body.innerHTML = `
      <span class="section-kicker">${esc(post.area)}</span>
      <h2>${esc(post.title)}</h2>
      ${postViewer(post)}
      <p>${esc(post.description)}</p>
      <p><strong>${esc(post.owner)}</strong></p>
    `;

    overlay.classList.remove("hidden");
    recordInterest(post);
  }

  function areaLabel(area) {
    return [
      area.area_name,
      area.town_city,
      area.district_lga,
      area.state_region,
      area.country
    ].filter(Boolean).join(", ");
  }

  function renderAreaSearchResults(query) {
    const list = $("areaChoices");
    if (!list) return;

    const search = normalize(query);
    const matches = (state.areas || []).filter(area => {
      const label = normalize(areaLabel(area));
      return !search || label.includes(search);
    });

    if (!matches.length) {
      list.innerHTML = `
        <div class="ac-no-area-results">
          <p>${search ? "This area does not exist yet." : "No registered areas are available yet."}</p>
          <button class="primary-button" id="acOfferCreateArea" type="button">Create this area</button>
        </div>
      `;
      const createButton = $("acOfferCreateArea");
      if (createButton) createButton.addEventListener("click", () => openCreateArea(query));
      return;
    }

    const html = matches.slice(0, 50).map(area => {
      const label = areaLabel(area);
      return `
        <article
          class="result-item"
          data-ac-area-choice="${esc(label)}"
          role="button"
          tabindex="0"
        >
          <div class="result-details">
            <strong>${esc(label)}</strong>
            <p>Registered Area Connect area</p>
          </div>
        </article>
      `;
    }).join("");

    list.innerHTML = html || `
      <div class="ac-no-area-results">
        <p>This area doesn't exist yet.</p>
        <button class="primary-button" id="acOfferCreateArea" type="button">
          Create this area?
        </button>
      </div>
    `;

    const createButton = $("acOfferCreateArea");
    if (createButton) {
      createButton.addEventListener("click", () => openCreateArea(query));
    }
  }

  function openCreateArea(initialName = "") {
    const body = $("modalBody");
    const overlay = $("modalOverlay");
    if (!body || !overlay) return;

    body.innerHTML = `
      <h2>Create a new area</h2>
      <p>This creates a shared browsing area. It does not change your registered profile location.</p>

      <label for="acAreaCountry">Country</label>
      <input id="acAreaCountry" required placeholder="Country">

      <label for="acAreaState">State or region</label>
      <input id="acAreaState" required placeholder="State or region">

      <label for="acAreaDistrict">District or LGA</label>
      <input id="acAreaDistrict" required placeholder="District or local government area">

      <label for="acAreaTown">Town or city</label>
      <input id="acAreaTown" required placeholder="Town or city">

      <label for="acAreaName">Area name</label>
      <input id="acAreaName" required placeholder="Neighborhood or area name" value="${esc(initialName)}">

      <button class="primary-button" id="acSaveNewArea" type="button">Save area</button>
      <p id="acAreaCreateStatus" role="status"></p>
    `;

    overlay.classList.remove("hidden");

    $("acSaveNewArea").addEventListener("click", async () => {
      const button = $("acSaveNewArea");
      const status = $("acAreaCreateStatus");
      const country = $("acAreaCountry").value.trim();
      const stateRegion = $("acAreaState").value.trim();
      const district = $("acAreaDistrict").value.trim();
      const town = $("acAreaTown").value.trim();
      const name = $("acAreaName").value.trim();

      if (!country || !stateRegion || !district || !town || !name) {
        status.textContent = "Please complete every location field.";
        return;
      }
      if (!state.user || !window.areaConnectSupabase) {
        status.textContent = "Please sign in before creating an area.";
        return;
      }
      if (!state.areasReady) {
        status.textContent = "The area registry database setup must be completed before an area can be saved.";
        return;
      }

      const normalizedName = normalize(
        [name, town, district, stateRegion, country].join(" ")
      );
      button.disabled = true;
      status.textContent = "Saving your area…";

      try {
        const result = await window.areaConnectSupabase
          .from("areas")
          .insert({
            area_name: name,
            town_city: town,
            district_lga: district,
            state_region: stateRegion,
            country,
            normalized_name: normalizedName,
            created_by: state.user.id
          })
          .select()
          .single();

        if (result.error) {
          if (result.error.code === "23505") {
            throw new Error("This area has already been created. Search for it and select it.");
          }
          throw result.error;
        }

        state.areas.push(result.data);
        saveSelectedArea(areaLabel(result.data));
        renderFeed("local");
        overlay.classList.add("hidden");
        if (typeof window.toast === "function") {
          window.toast("Your new browsing area has been created.");
        }
        document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
        $("homePage")?.classList.add("active");
        document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("selected"));
        document.querySelector('.nav-item[data-page="home"]')?.classList.add("selected");
      } catch (error) {
        console.error("Area creation failed:", error);
        status.textContent = error.message || "The area could not be saved.";
        button.disabled = false;
      }
    });
  }

  function addAreaSearchButton() {
    const input = $("areaSearch");
    if (!input || $("acSearchAreaButton")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.id = "acSearchAreaButton";
    button.className = "primary-button";
    button.textContent = "Search this area";

    input.insertAdjacentElement("afterend", button);

    button.addEventListener("click", () => {
      const value = input.value.trim();
      if (!value) {
        input.focus();
        return;
      }

      const match = (state.areas || []).find(area =>
        normalize(areaLabel(area)) === normalize(value)
      );

      if (!match) {
        openCreateArea(value);
        return;
      }

      saveSelectedArea(areaLabel(match));
      renderFeed("local");

      if (typeof window.toast === "function") {
        window.toast("My Area is now showing posts for " + areaLabel(match));
      }

      document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
      $("homePage")?.classList.add("active");
      document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("selected"));
      document.querySelector('.nav-item[data-page="home"]')?.classList.add("selected");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function refreshAreaPage() {
    addAreaSearchButton();
    const input = $("areaSearch");
    if (input) renderAreaSearchResults(input.value);
  }

  async function loadPosts() {
    if (state.loading) return;
    const supabase = window.areaConnectSupabase;
    if (!supabase) return;

    state.loading = true;

    try {
      const sessionResult = await supabase.auth.getSession();
      if (sessionResult.error) throw sessionResult.error;

      const user = sessionResult.data.session?.user;
      if (!user) {
        state.user = null;
        state.rows = [];
        return;
      }

      state.user = user;
      state.profile = window.areaConnectCurrentProfile || {};

      let savedArea = "";
      try {
        savedArea = localStorage.getItem("acSelectedBrowsingArea") || "";
      } catch {}

      if (!state.selectedArea) {
        state.selectedArea =
          savedArea ||
          profileLocation(state.profile) ||
          $("myAreaName")?.textContent?.trim() ||
          "Gwarinpa, Abuja";
      }

      saveSelectedArea(state.selectedArea);

      const result = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(300);

      if (result.error) throw result.error;
      state.rows = result.data || [];

      const areaResult = await supabase
        .from("areas")
        .select("*")
        .order("area_name", { ascending: true });

      if (areaResult.error) {
        console.warn("Area registry is not installed yet. Apply the area registry migration:", areaResult.error);
        state.areas = [];
        state.areasReady = false;
      } else {
        state.areas = areaResult.data || [];
        state.areasReady = true;

        // Restore only a real registered area. Old demo-area values in localStorage
        // must not silently become a publishing destination.
        const selectedMatch = state.areas.find(area =>
          normalize(areaLabel(area)) === normalize(state.selectedArea)
        );
        const registeredProfileArea = state.areas.find(area =>
          normalize(areaLabel(area)) === normalize(profileLocation(state.profile))
        );
        if (selectedMatch) {
          saveSelectedArea(areaLabel(selectedMatch));
        } else if (registeredProfileArea) {
          saveSelectedArea(areaLabel(registeredProfileArea));
        } else {
          saveSelectedArea("");
        }
      }

      renderProfileGallery();
      renderFeeds();
      refreshAreaPage();
    } catch (error) {
      console.error("Area Connect posts could not load:", error);
      if (typeof window.toast === "function") {
        window.toast("Posts could not load. Please refresh.");
      }
    } finally {
      state.loading = false;
    }
  }

  // script.js still contains a demonstration profile renderer. When the owner
  // returns to Profile, restore the Supabase gallery after that legacy renderer runs.
  document.addEventListener("click", event => {
    if (event.target.closest('.nav-item[data-page="profile"]')) {
      setTimeout(() => {
        if ($("profilePage")?.classList.contains("active") && state.user) {
          // Refresh from Supabase when returning to the owner's profile so the
          // gallery never depends only on the in-memory post list.
          loadPosts();
        }
      }, 0);
    }
  }, true);

  // Run after the existing app's script.js has installed its own handlers.
  document.addEventListener("click", event => {
    const createButton = event.target.closest(
      "#createPostButton, [data-profile-action='post']"
    );

    if (createButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openComposer();
      return;
    }

    const legacyAreaChoice = event.target.closest("[data-area-choice]");
    if (legacyAreaChoice) {
      event.preventDefault();
      event.stopImmediatePropagation();
      const label = legacyAreaChoice.dataset.areaChoice || "";
      const match = (state.areas || []).find(area => normalize(areaLabel(area)) === normalize(label));
      if (match) {
        saveSelectedArea(areaLabel(match));
        renderFeed("local");
      } else {
        openCreateArea(label.split(",")[0].trim());
      }
      return;
    }

    const areaChoice = event.target.closest("[data-ac-area-choice]");
    if (areaChoice) {
      event.preventDefault();
      event.stopImmediatePropagation();

      const area = areaChoice.dataset.acAreaChoice;
      saveSelectedArea(area);
      renderFeed("local");

      document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
      });

      $("homePage")?.classList.add("active");

      document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("selected");
      });

      document.querySelector('.nav-item[data-page="home"]')
        ?.classList.add("selected");

      window.scrollTo({ top: 0, behavior: "smooth" });

      if (typeof window.toast === "function") {
        window.toast("Browsing area changed to " + area);
      }
      return;
    }

    const profilePost = event.target.closest("[data-ac-profile-post]");
    if (profilePost) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showSelectedProfilePost(
        Number(profilePost.dataset.acProfilePost),
        profilePost
      );
      return;
    }

    const databasePost = event.target.closest("[data-ac-db-post]");
    if (databasePost) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openPost(databasePost.dataset.acDbPost);
    }
  }, true);

  document.addEventListener("input", event => {
    if (event.target?.id === "areaSearch") {
      renderAreaSearchResults(event.target.value);
    }
  });

  document.addEventListener("click", event => {
    if (event.target.closest("#areaSelector, #areaDropdownButton")) {
      setTimeout(refreshAreaPage, 50);
    }

    if (event.target.closest("#createAreaButton")) {
      event.preventDefault();
      openCreateArea($("areaSearch")?.value || "");
    }
  }, true);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      document.querySelectorAll("[data-ac-feed-video], [data-ac-gallery-video]").forEach(pauseVideo);
    } else {
      observeFeedVideos();
    }
  });

  window.addEventListener("areaConnectProfileReady", () => {
    state.profile = window.areaConnectCurrentProfile || {};
    loadPosts();
  });

  // The legacy app renderer may redraw demo content when Profile opens.
  // Reapply the signed-in user's database gallery after that renderer finishes.
  window.areaConnectRenderOwnGallery = () => {
    if (!state.user) return;
    renderProfileGallery();
  };

  window.areaConnectRefreshPosts = loadPosts;
  window.areaConnectRecordPostInterest = id => {
    const row = state.rows.find(item => String(item.id) === String(id));
    if (row) recordInterest(mapPost(row));
  };

  window.areaConnectRenderMyArea = area => {
    if (area) saveSelectedArea(area);
    renderFeed("local");
  };

  loadInterests();

  // Add styles required by the preview and search controls.
  const style = document.createElement("style");
  style.textContent = `
    .ac-feed-empty {
      width: min(86vw, 570px);
      min-height: 150px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 22px;
      color: #c6d5e1;
      background: #102a42;
      border: 1px solid #a0d6ff38;
      border-radius: 16px;
      font-size: 13px;
      line-height: 1.55;
    }

    #exploreTrack video,
    #localTrack video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      background: #071321;
    }

    .ac-video-label {
      position: absolute;
      right: 7px;
      top: 7px;
      z-index: 3;
      padding: 5px 8px;
      border-radius: 20px;
      color: #fff;
      background: #071a2bd9;
      font-size: 11px;
      pointer-events: none;
    }

    .ac-preview {
      margin: 14px 0;
      padding: 10px;
      overflow: hidden;
      background: #102a42;
      border: 1px solid #ffffff20;
      border-radius: 12px;
    }

    .ac-preview-heading {
      margin: 0 0 9px;
      font-weight: 700;
    }

    #acNewPostPreview video,
    #acNewPostPreview img {
      display: block;
      width: 100%;
      max-height: 280px;
      object-fit: contain;
      background: #050d16;
      border-radius: 8px;
    }

    #acNewPostPoster {
      margin-bottom: 8px;
    }

    #acSearchAreaButton {
      display: block;
      width: 100%;
      margin: 10px 0 14px;
    }

    .ac-custom-area-result {
      border: 1px solid #58b7ff66;
    }

    .ac-no-area-results {
      padding: 12px;
      color: #c6d5e1;
    }

    #galleryThumbnails .gallery-thumbnail {
      position: relative;
    }
  `;

  document.head.appendChild(style);

  // Wait for auth.js to publish the signed-in user and profile.
  (async () => {
    for (let attempt = 0; attempt < 50; attempt++) {
      if (
        window.areaConnectSupabase &&
        window.areaConnectCurrentUser &&
        window.areaConnectCurrentProfile
      ) {
        await loadPosts();
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 300));
    }

    // Still install the area search if the user is not signed in yet.
    refreshAreaPage();
  })();

})();
