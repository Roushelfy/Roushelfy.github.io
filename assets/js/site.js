/* Progressive motion for the academic website. Content remains visible without this file. */
(function () {
  "use strict";

  function init() {
    const root = document.getElementById("site-content");
    if (!root || root.dataset.motionReady) return;
    root.dataset.motionReady = "true";

    const easing = "cubic-bezier(.22, 1, .36, 1)";
    const preference = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    let reducedMotion = !preference || preference.matches;
    const canAnimate = typeof Element.prototype.animate === "function";
    const reveals = new Map();
    const detailControllers = [];
    let revealObserver = null;
    let scrollTarget = null;
    let scrollTimer = null;

    function focusWithoutScroll(element) {
      if (typeof element.focus !== "function") return;
      try { element.focus({ preventScroll: true }); }
      catch (error) { element.focus(); }
    }

    function revealImmediately(element) {
      const record = reveals.get(element);
      if (!record) return;
      reveals.delete(element);
      if (revealObserver) revealObserver.unobserve(element);
      record.animation.onfinish = null;
      record.animation.cancel();
    }

    function finishReveals() {
      if (revealObserver) revealObserver.disconnect();
      Array.from(reveals.keys()).forEach(revealImmediately);
    }

    // Paused WAAPI effects hide only successfully enhanced elements. Cancelling
    // an effect restores the original CSS, with no persistent hidden class.
    if (canAnimate && !reducedMotion && "IntersectionObserver" in window) {
      try {
        revealObserver = new IntersectionObserver(function (entries) {
          const entering = entries.filter(function (entry) {
            const record = reveals.get(entry.target);
            return entry.isIntersecting && record && !record.started;
          }).sort(function (a, b) {
            return reveals.get(a.target).order - reveals.get(b.target).order;
          });
          entering.forEach(function (entry, index) {
            const record = reveals.get(entry.target);
            if (reducedMotion) {
              revealImmediately(entry.target);
              return;
            }
            record.started = true;
            revealObserver.unobserve(entry.target);
            try {
              record.animation.effect.updateTiming({ delay: Math.min(index * 70, 210) });
              record.animation.play();
            } catch (error) {
              revealImmediately(entry.target);
            }
          });
        }, { threshold: 0.08 });

        root.querySelectorAll("[data-reveal], .publication-card, .award-entry, .cv-section, .project-card").forEach(function (element, order) {
          const animation = element.animate([
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" }
          ], { duration: 560, easing: easing, fill: "both" });
          reveals.set(element, { animation: animation, order: order, started: false });
          animation.pause();
          animation.currentTime = 0;
          animation.onfinish = function () { revealImmediately(element); };
          revealObserver.observe(element);
        });
      } catch (error) {
        finishReveals();
      }
    }

    // Keyboard navigation must never leave focus inside an invisible reveal.
    root.addEventListener("focusin", function (event) {
      Array.from(reveals.keys()).forEach(function (element) {
        if (element.contains(event.target)) revealImmediately(element);
      });
    });

    function enhanceDetails(details) {
      const summary = Array.from(details.children).find(function (child) {
        return child.tagName === "SUMMARY";
      });
      const content = details.querySelector(".home-detail");
      if (!summary || !content || typeof details.open !== "boolean") return;

      let animation = null;
      let targetOpen = details.open;
      let savedStyles = null;
      let enabled = canAnimate;

      function syncExpanded() {
        details.dataset.expanded = String(animation ? targetOpen : details.open);
      }

      function stopAnimation() {
        if (!animation) return;
        const previous = animation;
        animation = null;
        previous.onfinish = null;
        previous.oncancel = null;
        previous.cancel();
      }

      function finish() {
        if (!animation && !savedStyles) return;
        stopAnimation();
        details.open = targetOpen;
        if (savedStyles) {
          Object.keys(savedStyles).forEach(function (property) {
            const saved = savedStyles[property];
            if (saved.value) details.style.setProperty(property, saved.value, saved.priority);
            else details.style.removeProperty(property);
          });
          savedStyles = null;
        }
        syncExpanded();
      }

      syncExpanded();
      details.addEventListener("toggle", function () {
        // Respect native/programmatic closing, including a named details group.
        if (animation && !details.open) {
          targetOpen = false;
          finish();
        } else if (!animation) {
          syncExpanded();
        }
      });

      summary.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button > 0 || !enabled || reducedMotion) return;
        if (event.target.closest("a, button, input, select, textarea, label, [contenteditable='true']")) return;
        event.preventDefault();

        // DOM.open stays true throughout a closing animation. Track intent
        // separately, and sample the rendered height BEFORE cancelling a reversal.
        targetOpen = animation ? !targetOpen : !details.open;
        const startHeight = details.getBoundingClientRect().height;
        stopAnimation();
        if (!savedStyles) {
          savedStyles = {};
          ["height", "overflow"].forEach(function (property) {
            savedStyles[property] = {
              value: details.style.getPropertyValue(property),
              priority: details.style.getPropertyPriority(property)
            };
          });
        }
        if (!targetOpen && content.contains(document.activeElement)) {
          focusWithoutScroll(summary);
        }

        try {
          details.style.height = "auto";
          details.open = targetOpen;
          const endHeight = details.getBoundingClientRect().height;
          details.open = true;
          details.dataset.expanded = String(targetOpen);

          // Rects are border-box measurements; CSS height may be content-box.
          const style = window.getComputedStyle(details);
          const extras = style.boxSizing === "border-box" ? 0 :
            ["paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth"]
              .reduce(function (sum, name) { return sum + (parseFloat(style[name]) || 0); }, 0);
          const from = Math.max(0, startHeight - extras) + "px";
          const to = Math.max(0, endHeight - extras) + "px";
          details.style.height = from;
          details.style.overflow = "hidden";

          if (Math.abs(startHeight - endHeight) < 1) {
            finish();
            return;
          }
          animation = details.animate([{ height: from }, { height: to }], {
            duration: 360, easing: easing, fill: "both"
          });
          const current = animation;
          animation.onfinish = animation.oncancel = function () {
            if (animation === current) finish();
          };
        } catch (error) {
          // This click was intercepted, so complete it before returning all
          // subsequent interaction to the browser's native details behavior.
          enabled = false;
          finish();
        }
      });
      detailControllers.push({ finish: finish });
    }

    root.querySelectorAll("details[data-animated-details]").forEach(enhanceDetails);
    function finishDetails() {
      detailControllers.forEach(function (controller) { controller.finish(); });
    }
    // Release transient fixed heights if responsive wrapping changes mid-motion.
    window.addEventListener("resize", finishDetails, { passive: true });
    window.addEventListener("beforeprint", function () {
      finishReveals();
      finishDetails();
    });

    function clearScrollTarget() {
      window.clearTimeout(scrollTimer);
      scrollTarget = null;
    }

    function scheduleScrollClear() {
      if (!scrollTarget) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(clearScrollTarget, 160);
    }

    function scrollTo(target, behavior) {
      try {
        target.scrollIntoView({ behavior: behavior, block: "start" });
      } catch (error) {
        target.scrollIntoView(true);
      }
    }

    // The shared header is outside #site-content. Only marked, local links
    // are enhanced; modifier clicks and every other link retain native behavior.
    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button > 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[data-scroll]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#" || href.length < 2) return;
      let target;
      try { target = document.getElementById(decodeURIComponent(href.slice(1))); }
      catch (error) { return; }
      if (!target || typeof target.scrollIntoView !== "function") return;
      event.preventDefault();

      if (window.location.hash !== href) {
        try { window.history.pushState(null, "", href); } catch (error) { /* Sandboxed preview. */ }
      }
      const temporaryTabIndex = !target.hasAttribute("tabindex");
      if (temporaryTabIndex) target.setAttribute("tabindex", "-1");
      focusWithoutScroll(target);
      if (temporaryTabIndex) {
        target.addEventListener("blur", function () { target.removeAttribute("tabindex"); }, { once: true });
      }
      scrollTarget = reducedMotion ? null : target;
      scrollTo(target, reducedMotion ? "auto" : "smooth");
      scheduleScrollClear();
    });

    // Observe completion without replacing native scrolling or handling wheel
    // input. User input simply clears our pending reduced-motion destination.
    window.addEventListener("scroll", scheduleScrollClear, { passive: true });
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (type) {
      window.addEventListener(type, clearScrollTarget, { passive: true });
    });

    function preferenceChanged(event) {
      reducedMotion = event.matches;
      if (!reducedMotion) return;
      finishReveals();
      finishDetails();
      if (scrollTarget) {
        const target = scrollTarget;
        clearScrollTarget();
        scrollTo(target, "auto");
      }
    }
    if (preference) {
      if (typeof preference.addEventListener === "function") preference.addEventListener("change", preferenceChanged);
      else if (typeof preference.addListener === "function") preference.addListener(preferenceChanged);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
