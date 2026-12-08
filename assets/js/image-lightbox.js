/* 图片灯箱：点击带 data-hf-zoom 的图片放大查看 */
(function () {
    "use strict";
    if (window.__hfLightboxReady) return;
    window.__hfLightboxReady = true;

    var overlay = null;
    var lastFocused = null;

    function build() {
        overlay = document.createElement("div");
        overlay.className = "hf-lightbox";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "图片预览");
        overlay.hidden = true;

        var closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "hf-lightbox__close";
        closeBtn.setAttribute("aria-label", "关闭预览");
        closeBtn.innerHTML = "&times;";

        var img = document.createElement("img");
        img.className = "hf-lightbox__img";
        img.alt = "";

        var caption = document.createElement("div");
        caption.className = "hf-lightbox__caption";

        overlay.appendChild(closeBtn);
        overlay.appendChild(img);
        overlay.appendChild(caption);
        document.body.appendChild(overlay);

        closeBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            hide();
        });
        overlay.addEventListener("click", function (e) {
            if (e.target === overlay || e.target === img) hide();
        });
    }

    function show(src, alt, caption) {
        if (!overlay) build();
        var img = overlay.querySelector(".hf-lightbox__img");
        var cap = overlay.querySelector(".hf-lightbox__caption");
        img.src = src;
        img.alt = alt || "";
        cap.textContent = caption || "";
        cap.style.display = caption ? "" : "none";
        overlay.hidden = false;
        requestAnimationFrame(function () {
            overlay.classList.add("hf-lightbox--visible");
        });
        document.body.classList.add("hf-lightbox-open");
        overlay.querySelector(".hf-lightbox__close").focus();
    }

    function hide() {
        if (!overlay) return;
        overlay.classList.remove("hf-lightbox--visible");
        document.body.classList.remove("hf-lightbox-open");
        var done = function () {
            overlay.hidden = true;
            var img = overlay.querySelector(".hf-lightbox__img");
            img.removeAttribute("src");
            overlay.removeEventListener("transitionend", done);
        };
        overlay.addEventListener("transitionend", done);
        setTimeout(done, 260);
        if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    document.addEventListener("click", function (e) {
        var trigger = e.target.closest("[data-hf-zoom]");
        if (!trigger) return;
        e.preventDefault();
        var src = trigger.getAttribute("data-hf-full");
        var img = trigger.querySelector("img");
        var alt = (img && img.getAttribute("alt")) || "";
        var caption = trigger.getAttribute("data-hf-caption") || "";
        if (!src) return;
        lastFocused = trigger;
        show(src, alt, caption);
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && overlay && !overlay.hidden) hide();
    });
})();
