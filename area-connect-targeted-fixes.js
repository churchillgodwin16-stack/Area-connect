
/*
AREA CONNECT — FINAL VIDEO PREVIEW AND VISITOR MENU FIX
Load after script.js
*/
(function () {
  "use strict";

  // VIDEO GALLERY: use the same short preview behavior as the billboards.
  const originalGalleryRenderer = renderGalleryThumbnails;

  renderGalleryThumbnails = function (posts) {
    const gallery = document.getElementById("galleryThumbnails");
    if (!gallery || !Array.isArray(posts)) return;

    gallery.innerHTML = posts.map((post, index) => {
      const media = post.video
        ? `
          <video
            src="${esc(post.image || "")}"
            ${post.thumbnail ? `poster="${esc(post.thumbnail)}"` : ""}
            muted
            playsinline
            preload="metadata"
            data-ac-preview
          ></video>
          <span class="ac-video-label">▶</span>
        `
        : imageCard(post.image, post.title);

      return `
        <div class="gallery-thumbnail ${index === selectedProfilePost ? "active" : ""}"
          data-profile-post="${index}"
          role="button"
          tabindex="0">
          ${media}
          <span>${esc(post.title || "")}</span>
        </div>
      `;
    }).join("");

    // Uses the existing billboard preview system:
    // play briefly, pause, and reset. No continuous autoplay.
    requestAnimationFrame(() => {
      if (typeof acStartVisibleVideoPreviews === "function") {
        acStartVisibleVideoPreviews();
      }
    });
  };

  // VISITOR PRIVACY: hide the owner's management controls
  // only while another person's Business Space is displayed.
  function applyVisitorPrivacy() {
    const page = document.getElementById("profilePage");
    if (!page) return;

    const isVisitor =
      page.classList.contains("active") &&
      typeof activeProfileOwner !== "undefined" &&
      typeof myBusiness !== "undefined" &&
      activeProfileOwner !== myBusiness;

    const ownerControls = [
      "#profileMenuButton",
      "#createPostButton",
      "#changeProfilePictureButton",
      "#profilePictureInput",
      "#profileAvatarButton",
      ".avatar-edit-button",
      ".profile-intro .primary-button"
    ];

    ownerControls.forEach(selector => {
      page.querySelectorAll(selector).forEach(element => {
        element.hidden = isVisitor;

        if (isVisitor) {
          element.style.setProperty("display", "none", "important");
        } else {
          element.style.removeProperty("display");
        }
      });
    });

    // The floating settings menu is outside profilePage.
    const menu = document.getElementById("profileMenu");

    if (menu && isVisitor) {
      menu.hidden = true;
      menu.classList.add("hidden");
      menu.style.setProperty("display", "none", "important");
    } else if (menu) {
      menu.hidden = false;
      menu.style.removeProperty("display");
      // Keep its normal hidden class until the owner opens it.
    }
  }

  // Apply privacy after every profile render.
  const originalRenderProfile = renderProfile;

  renderProfile = function (...args) {
    const result = originalRenderProfile.apply(this, args);

    requestAnimationFrame(() => {
      applyVisitorPrivacy();

      if (typeof acStartVisibleVideoPreviews === "function") {
        acStartVisibleVideoPreviews();
      }
    });

    return result;
  };

  // Returning to your own Profile through the bottom navigation
  // must restore your owner controls.
  document.addEventListener("click", event => {
    const ownProfileButton = event.target.closest(
      '.nav-item[data-page="profile"]'
    );

    if (ownProfileButton) {
      viewingPublicProfile = false;
      activeProfileOwner = myBusiness;
    }

    requestAnimationFrame(applyVisitorPrivacy);
  }, true);

  // Recheck if profile content changes.
  const profilePage = document.getElementById("profilePage");

  if (profilePage) {
    new MutationObserver(() => {
      applyVisitorPrivacy();
    }).observe(profilePage, {
      childList: true,
      subtree: true
    });
  }

  // Keep gallery videos on the short-preview system after refreshes.
  const gallery = document.getElementById("galleryThumbnails");

  if (gallery) {
    new MutationObserver(() => {
      requestAnimationFrame(() => {
        if (typeof acStartVisibleVideoPreviews === "function") {
          acStartVisibleVideoPreviews();
        }
      });
    }).observe(gallery, {
      childList: true
    });
  }

  applyVisitorPrivacy();
})();

/* FINAL FIX: OWNER-ONLY PROFILE MENU + WHITE GALLERY TITLES */

function acEnforceProfileOwnerOnlyMenu() {
  const profile = document.getElementById("profilePage");
  const menuButton = document.getElementById("profileMenuButton");
  const menu = document.getElementById("profileMenu");

  if (!profile || !menuButton) return;

  const isVisitor =
    typeof activeProfileOwner !== "undefined" &&
    typeof myBusiness !== "undefined" &&
    activeProfileOwner !== myBusiness;

  // Hide the three-line button and its settings menu from visitors.
  menuButton.hidden = isVisitor;
  menuButton.style.setProperty(
    "display",
    isVisitor ? "none" : "",
    "important"
  );

  if (menu) {
    if (isVisitor) {
      menu.hidden = true;
      menu.classList.add("hidden");
      menu.style.setProperty("display", "none", "important");
    } else {
      menu.hidden = false;
      menu.style.removeProperty("display");
    }
  }
}

// Run after the profile is rendered.
const acPreviousProfileRender = renderProfile;

renderProfile = function (...args) {
  const result = acPreviousProfileRender.apply(this, args);
  requestAnimationFrame(acEnforceProfileOwnerOnlyMenu);
  return result;
};

// Recheck whenever the visitor opens or changes a page.
document.addEventListener("click", () => {
  requestAnimationFrame(acEnforceProfileOwnerOnlyMenu);
}, true);

// Keep gallery titles bright and readable.
const acFinalProfileStyles = document.createElement("style");

acFinalProfileStyles.textContent = `
  #galleryThumbnails .gallery-thumbnail > span:last-child {
    color: #ffffff !important;
    font-weight: 700 !important;
    text-shadow: 0 1px 4px #000000 !important;
  }

  #profilePage #profileMenuButton[hidden] {
    display: none !important;
  }
`;

document.head.appendChild(acFinalProfileStyles);

acEnforceProfileOwnerOnlyMenu();
