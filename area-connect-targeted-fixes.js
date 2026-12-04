/*
AREA CONNECT — TARGETED PROFILE / VIDEO / BILLBOARD FIX
Load this file AFTER script.js.
*/
(function () {
  "use strict";

  // 1. Real video previews in the profile gallery
  if (typeof renderGalleryThumbnails === "function") {
    const originalImageCard = typeof imageCard === "function" ? imageCard : null;

    renderGalleryThumbnails = function (posts) {
      const gallery = document.getElementById("galleryThumbnails");
      if (!gallery || !Array.isArray(posts)) return;

      gallery.innerHTML = posts.map((post, index) => {
        const title = typeof esc === "function" ? esc(post.title || "") : String(post.title || "");
        let media = "";

        if (post.video && post.image) {
          const src = typeof esc === "function" ? esc(post.image) : post.image;
          const poster = post.thumbnail
            ? ` poster="${typeof esc === "function" ? esc(post.thumbnail) : post.thumbnail}"`
            : "";
          media = `
            <video class="ac-small-video-preview"
              src="${src}"${poster}
              muted autoplay loop playsinline preload="auto"
              aria-label="${title || "Video preview"}"></video>
            <span class="ac-video-label">▶</span>
          `;
        } else if (originalImageCard) {
          media = originalImageCard(post.image, post.title);
        } else {
          const src = typeof esc === "function" ? esc(post.image || "") : (post.image || "");
          media = `<img src="${src}" alt="${title}" loading="lazy">`;
        }

        return `
          <div class="gallery-thumbnail ${index === selectedProfilePost ? "active" : ""}"
            data-profile-post="${index}" role="button" tabindex="0">
            ${media}
            <span>${title}</span>
          </div>
        `;
      }).join("");

      gallery.querySelectorAll("video.ac-small-video-preview").forEach(video => {
        video.muted = true;
        video.defaultMuted = true;
        video.autoplay = true;
        video.loop = true;
        video.playsInline = true;
        video.play().catch(() => {});
      });
    };
  }

  function restartGalleryVideoPreviews() {
    const page = document.getElementById("profilePage");
    if (!page || !page.classList.contains("active")) return;

    page.querySelectorAll("#galleryThumbnails video.ac-small-video-preview")
      .forEach(video => {
        video.muted = true;
        video.play().catch(() => {});
      });
  }

  // 2. Hide owner controls only on a visitor's Business Space page
  function applyBusinessSpaceVisitorPrivacy() {
    const page = document.getElementById("profilePage");
    if (!page) return;

    const isVisitor = page.classList.contains("active") &&
      typeof viewingPublicProfile !== "undefined" &&
      !!viewingPublicProfile &&
      typeof activeProfileOwner !== "undefined" &&
      typeof myBusiness !== "undefined" &&
      activeProfileOwner !== myBusiness;

    [
      "#profileMenuButton",
      "#createPostButton",
      "#changeProfilePictureButton",
      "#profilePictureInput",
      "#profileAvatarButton",
      ".avatar-edit-button",
      ".profile-intro .primary-button"
    ].forEach(selector => {
      page.querySelectorAll(selector).forEach(element => {
        element.hidden = isVisitor;
        if (isVisitor) {
          element.style.setProperty("display", "none", "important");
          element.setAttribute("aria-hidden", "true");
        } else {
          element.style.removeProperty("display");
          element.removeAttribute("aria-hidden");
        }
      });
    });

    const floatingMenu = document.getElementById("profileMenu");
    if (floatingMenu) {
      if (isVisitor) {
        floatingMenu.classList.add("hidden");
        floatingMenu.hidden = true;
        floatingMenu.style.setProperty("display", "none", "important");
      } else {
        floatingMenu.hidden = false;
        floatingMenu.style.removeProperty("display");
      }
    }
  }

  if (typeof renderProfile === "function") {
    const originalRenderProfile = renderProfile;
    renderProfile = function () {
      const result = originalRenderProfile.apply(this, arguments);
      requestAnimationFrame(() => {
        applyBusinessSpaceVisitorPrivacy();
        restartGalleryVideoPreviews();
      });
      return result;
    };
  }

  document.addEventListener("click", () => {
    requestAnimationFrame(() => {
      applyBusinessSpaceVisitorPrivacy();
      restartGalleryVideoPreviews();
    });
  }, true);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      applyBusinessSpaceVisitorPrivacy();
      restartGalleryVideoPreviews();
    }
  });

  // 3. Hide countdown text without stopping billboard rotation
  const style = document.createElement("style");
  style.textContent = `
    #acAdCountdown {
      display: none !important;
      visibility: hidden !important;
    }

    #galleryThumbnails .gallery-thumbnail {
      position: relative;
      overflow: hidden;
    }

    #galleryThumbnails .gallery-thumbnail video,
    #galleryThumbnails .gallery-thumbnail img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    #galleryThumbnails .gallery-thumbnail .ac-video-label {
      position: absolute;
      right: 5px;
      bottom: 5px;
      z-index: 2;
      padding: 2px 5px;
      border-radius: 10px;
      background: rgba(0, 0, 0, .68);
      color: #fff;
      font-size: 10px;
      pointer-events: none;
    }

    #profilePage #profileMenuButton[hidden],
    #profileMenu[hidden] {
      display: none !important;
    }
  `;
  document.head.appendChild(style);

  applyBusinessSpaceVisitorPrivacy();
  restartGalleryVideoPreviews();
})();