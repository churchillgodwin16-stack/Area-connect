/*
AREA CONNECT — PROFILE OWNERSHIP AND DATABASE GALLERY COORDINATION
The Supabase posts module is the source of truth for the signed-in user's gallery.
This file only preserves visitor privacy and reapplies the database gallery after
the legacy demo renderer finishes.
*/
(function () {
  "use strict";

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

    const menu = document.getElementById("profileMenu");
    if (menu && isVisitor) {
      menu.hidden = true;
      menu.classList.add("hidden");
      menu.style.setProperty("display", "none", "important");
    } else if (menu) {
      menu.hidden = false;
      menu.style.removeProperty("display");
    }
  }

  function restoreOwnDatabaseGallery() {
    if (typeof activeProfileOwner === "undefined" ||
        typeof myBusiness === "undefined" ||
        activeProfileOwner !== myBusiness ||
        viewingPublicProfile) return;

    if (typeof window.areaConnectRenderOwnGallery === "function") {
      window.areaConnectRenderOwnGallery();
    }
  }

  // Run after the original demo renderer so it cannot replace real user posts.
  const originalRenderProfile = renderProfile;
  renderProfile = function (...args) {
    const result = originalRenderProfile.apply(this, args);
    requestAnimationFrame(() => {
      restoreOwnDatabaseGallery();
      applyVisitorPrivacy();
    });
    return result;
  };

  // Explicitly return to the signed-in user's own profile from the bottom nav.
  document.addEventListener("click", event => {
    const ownProfileButton = event.target.closest('.nav-item[data-page="profile"]');
    if (ownProfileButton) {
      viewingPublicProfile = false;
      activeProfileOwner = myBusiness;
      requestAnimationFrame(() => {
        restoreOwnDatabaseGallery();
        applyVisitorPrivacy();
      });
    }
  }, true);

  const profilePage = document.getElementById("profilePage");
  if (profilePage) {
    new MutationObserver(() => {
      requestAnimationFrame(() => {
        restoreOwnDatabaseGallery();
        applyVisitorPrivacy();
      });
    }).observe(profilePage, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  applyVisitorPrivacy();
})();
