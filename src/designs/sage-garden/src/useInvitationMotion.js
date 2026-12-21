import { useLayoutEffect } from "react";

export function useInvitationMotion(flowRef, enabled) {
  useLayoutEffect(() => {
    if (!enabled) return;
    const designRoot = flowRef.current?.closest(".dreamz-design--sage-garden");
    const flow = flowRef.current;
    if (!flow || !designRoot || !("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = flow.querySelectorAll("[data-reveal]");
    const ambientLayers = flow.querySelectorAll("[data-ambient]");
    const show = (element, useEntrance = true) => {
      element.dataset.revealState = useEntrance ? "shown" : "static";
      revealObserver.unobserve(element);
    };
    // Observe real intersections so a group can reveal even if it is taller
    // than the viewport or inside the progressively clipped scroll.
    const revealObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target.dataset.revealState === "pending") show(target);
      }
    });
    const ambientObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        target.toggleAttribute("data-in-view", isIntersecting && intersectionRatio > 0);
      }
    }, { threshold: [0, 0.01] });

    const syncVisibility = () => {
      designRoot.toggleAttribute("data-wedding-tab-hidden", document.hidden);
    };
    const revealOnFocus = (event) => {
      for (const element of reveals) {
        if (element.dataset.revealState === "pending" && element.contains(event.target)) {
          show(element, false);
        }
      }
    };
    const syncPreference = () => {
      for (const element of reveals) {
        if (motionPreference.matches) {
          show(element, false);
        } else if (!element.hasAttribute("data-reveal-state")) {
          revealObserver.observe(element);
          element.dataset.revealState = "pending";
        }
      }
    };

    ambientLayers.forEach((element) => ambientObserver.observe(element));
    syncPreference();
    syncVisibility();
    flow.addEventListener("focusin", revealOnFocus);
    motionPreference.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      revealObserver.disconnect();
      ambientObserver.disconnect();
      flow.removeEventListener("focusin", revealOnFocus);
      motionPreference.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
      designRoot.removeAttribute("data-wedding-tab-hidden");
      reveals.forEach((element) => element.removeAttribute("data-reveal-state"));
      ambientLayers.forEach((element) => element.removeAttribute("data-in-view"));
    };
  }, [flowRef, enabled]);
}
