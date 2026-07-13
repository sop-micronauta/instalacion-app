(function () {
  var selector = document.getElementById("selector");
  var backHomeButton = document.querySelector(".back-home");
  var guideSections = Array.prototype.slice.call(document.querySelectorAll("[data-guide]"));
  var platformButtons = Array.prototype.slice.call(document.querySelectorAll("[data-platform]"));
  var modal = document.getElementById("image-modal");
  var modalImage = document.getElementById("modal-image");
  var lastFocusedElement = null;

  function getPlatformLabel(platform) {
    return platform === "ios" ? "iPhone / iOS" : "Android";
  }

  function showGuide(platform) {
    var selectedGuide = document.querySelector('[data-guide="' + platform + '"]');

    if (!selectedGuide) {
      return;
    }

    selector.classList.add("hidden");
    backHomeButton.classList.remove("hidden");

    guideSections.forEach(function (section) {
      section.classList.toggle("hidden", section !== selectedGuide);
    });

    platformButtons.forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-platform") === platform);
    });

    selectedGuide.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#" + platform);
  }

  function showHome() {
    selector.classList.remove("hidden");
    backHomeButton.classList.add("hidden");

    guideSections.forEach(function (section) {
      section.classList.add("hidden");
    });

    platformButtons.forEach(function (button) {
      button.classList.remove("is-active");
    });

    history.replaceState(null, "", window.location.pathname + window.location.search);
    selector.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function detectPlatform() {
    var userAgent = (navigator.userAgent || "").toLowerCase();
    var isIOS = /iphone|ipad|ipod/.test(userAgent);
    var isAndroid = /android/.test(userAgent);

    if (isIOS) {
      return "ios";
    }

    if (isAndroid) {
      return "android";
    }

    return null;
  }

  function recommendPlatform() {
    var detectedPlatform = detectPlatform();

    if (!detectedPlatform) {
      return;
    }

    platformButtons.forEach(function (button) {
      var platform = button.getAttribute("data-platform");
      var recommendation = button.querySelector("[data-recommendation]");
      var isMatch = platform === detectedPlatform;

      button.classList.toggle("is-recommended", isMatch);

      if (recommendation) {
        recommendation.classList.toggle("hidden", !isMatch);
      }

      if (isMatch) {
        button.setAttribute("aria-label", getPlatformLabel(platform) + " recomendado para tu dispositivo");
      }
    });
  }

  function openModal(imagePath, altText, triggerElement) {
    if (!imagePath || !modal || !modalImage) {
      return;
    }

    lastFocusedElement = triggerElement || document.activeElement;
    modalImage.src = imagePath;
    modalImage.alt = altText || "Imagen ampliada del instructivo";
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    var closeButton = modal.querySelector(".modal-close");

    if (closeButton) {
      closeButton.focus();
    }
  }

  function closeModal() {
    if (!modal || modal.classList.contains("hidden")) {
      return;
    }

    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    modalImage.src = "";
    modalImage.alt = "";
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  platformButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var platform = button.getAttribute("data-platform");
      showGuide(platform);
    });
  });

  document.addEventListener("click", function (event) {
    var homeTrigger = event.target.closest("[data-action='go-home']");
    var closeTrigger = event.target.closest("[data-action='close-modal']");
    var imageTrigger = event.target.closest(".step-image-button");

    if (homeTrigger) {
      showHome();
      return;
    }

    if (closeTrigger) {
      closeModal();
      return;
    }

    if (imageTrigger) {
      openModal(
        imageTrigger.getAttribute("data-image"),
        imageTrigger.getAttribute("data-alt"),
        imageTrigger
      );
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  recommendPlatform();

  if (window.location.hash === "#android") {
    showGuide("android");
  } else if (window.location.hash === "#ios") {
    showGuide("ios");
  }
})();
