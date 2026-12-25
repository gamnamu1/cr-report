"use client";

import { useEffect } from "react";

export default function EssayControls() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".crEssay");
    if (root) return attachEssay(root);
  }, []);
  return null;
}

// 페이지 내부에서만 동작합니다. 재방문 시 이전 이벤트를 남기지 않습니다.
function attachEssay(root: HTMLElement) {
  const disposers: (() => void)[] = [];
  function on<K extends keyof HTMLElementEventMap>(
    el: HTMLElement | Document | Window,
    event: K,
    callback: (event: HTMLElementEventMap[K]) => void,
  ) {
    el.addEventListener(event, callback as EventListener);
    disposers.push(() => el.removeEventListener(event, callback as EventListener));
  }

  // 제목의 세 단추가 각자 본문 한 단어의 색만 바꿉니다.
  // ‘질서···’는 단추 하나입니다. 강조 표식은 1~4장의 본문에만 있습니다.
  const article = root.querySelector("article");
  if (article) {
    const toggles = article.querySelectorAll<HTMLButtonElement>(".wordTitle button[data-key]");
    toggles.forEach(button => {
      const key = button.dataset.key;
      if (!key) return;
      const state = "show-" + key;
      on(button, "click", () => {
        const enabled = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", String(enabled));
        article.classList.toggle(state, enabled);
      });
    });
  }

  // 낭독 및 영상. 재생 상태는 실제 미디어 이벤트와 동기화합니다.
  const sound = root.querySelector<HTMLAudioElement>("#essayAudio");
  const listen = root.querySelector<HTMLButtonElement>(".listenButton");
  const status = root.querySelector<HTMLElement>("#audioStatus");
  if (sound && listen && status) {
    const sync = () => {
      const playing = !sound.paused && !sound.ended && !sound.error;
      const label = playing ? "낭독 일시정지" : "에세이 낭독 듣기";
      listen.setAttribute("aria-pressed", String(playing));
      listen.setAttribute("aria-label", label);
      listen.title = label;
      if (playing) status.textContent = "";
    };
    const failed = () => {
      sync();
      status.textContent = "낭독을 재생할 수 없습니다. 잠시 후 다시 시도해 주세요.";
    };
    on(listen, "click", () => {
      if (!sound.paused) {
        sound.pause();
        return;
      }
      status.textContent = "";
      if (sound.error) sound.load();
      sound.play().catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) failed();
      });
    });
    on(sound, "playing", sync);
    on(sound, "pause", sync);
    on(sound, "ended", sync);
    on(sound, "error", failed);
    disposers.push(() => sound.pause());
  }

  const watch = root.querySelector<HTMLButtonElement>(".watchButton");
  const dialog = root.querySelector<HTMLDialogElement>("#essayVideoDialog");
  const mount = dialog?.querySelector<HTMLElement>(".videoMount");
  const dismissVideo = dialog?.querySelector<HTMLButtonElement>(".dismiss");
  const src = watch?.dataset.videoSrc;
  if (watch && dialog && mount && dismissVideo && src) {
    // 외부 플레이어는 독자가 영상 아이콘을 누를 때만 불러옵니다.
    const url = new URL(src);
    url.searchParams.set("autoplay", "1");
    url.searchParams.set("playsinline", "1");
    url.searchParams.set("dnt", "1");
    // 영상 위에 제목, 업로더 이름, 프로필 이미지를 띄우지 않습니다.
    url.searchParams.set("title", "0");
    url.searchParams.set("byline", "0");
    url.searchParams.set("portrait", "0");
    let iconTop = 0;

    on(watch, "click", () => {
      if (dialog.open) return;
      sound?.pause();
      iconTop = watch.getBoundingClientRect().top;
      dialog.showModal();
      const player = document.createElement("iframe");
      player.title = "언어, 관계, 질서··· — 에세이 영상 (Vimeo)";
      player.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      player.allowFullscreen = true;
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.src = url.href;
      mount.replaceChildren(player);
    });
    on(dialog, "click", e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    });
    on(dismissVideo, "click", () => dialog.close());
    on(dialog, "close", () => {
      if (dialog.open) return;
      mount.replaceChildren();
      // 창이 열린 동안 배경이 움직였더라도 아이콘을 누르던 자리로 돌아갑니다.
      window.scrollBy({ top: watch.getBoundingClientRect().top - iconTop, behavior: "instant" });
      watch.focus({ preventScroll: true });
    });

    // 뒤로 가기와 페이지 이탈 때에도 소리가 남지 않도록 합니다.
    const clearVideo = () => {
      mount.replaceChildren();
      if (dialog.open) dialog.close();
    };
    window.addEventListener("pagehide", clearVideo);
    disposers.push(() => {
      window.removeEventListener("pagehide", clearVideo);
      clearVideo();
    });
  }

  const terms = Array.from(root.querySelectorAll<HTMLButtonElement>(".term"));
  const notes = Array.from(root.querySelectorAll<HTMLDetailsElement>(".notes details"));
  let active: HTMLButtonElement | null = null;
  let popup: HTMLElement | null = null;
  let locked = false;
  let keys = false;
  let timer: number | undefined;

  function close() {
    window.clearTimeout(timer);
    if (popup) popup.hidden = true;
    if (active) active.setAttribute("aria-expanded", "false");
    active = null;
    popup = null;
    locked = false;
  }

  function locate() {
    if (!active || !popup) return;
    const a = active.getBoundingClientRect();
    const b = popup.getBoundingClientRect();
    const w = document.documentElement.clientWidth;
    const h = window.innerHeight;
    if (a.bottom < 0 || a.top > h) return close();
    const x = Math.max(12, Math.min(w - b.width - 12, a.left + (a.width - b.width) / 2));
    const y = (h - a.bottom >= b.height + 20 || h - a.bottom > a.top)
      ? a.bottom + 8 : a.top - b.height - 8;
    popup.style.left = x + "px";
    popup.style.top = Math.max(10, Math.min(y, h - b.height - 10)) + "px";
  }

  function leave() {
    window.clearTimeout(timer);
    if (!locked) timer = window.setTimeout(close, 180);
  }

  function dismiss() {
    const previous = active;
    if (!previous) return;
    previous.focus({ preventScroll: true });
    close();
  }

  terms.forEach(button => {
    const tip = document.getElementById(button.getAttribute("aria-controls") || "");
    if (!tip) return;
    function show(pin: boolean) {
      if (!tip) return;
      close();
      active = button;
      popup = tip;
      locked = pin;
      button.setAttribute("aria-expanded", "true");
      tip.hidden = false;
      tip.scrollTop = 0;
      locate();
    }
    on(button, "pointerenter", e => { if (e.pointerType === "mouse" && !locked) show(false); });
    on(button, "pointerleave", e => { if (e.pointerType === "mouse") leave(); });
    on(button, "focus", () => { if (keys) show(false); });
    on(button, "click", () => { if (active === button && locked) close(); else show(true); });
    on(tip, "pointerenter", () => window.clearTimeout(timer));
    on(tip, "pointerleave", leave);
    const dismissButton = tip.querySelector("button");
    if (dismissButton) on(dismissButton, "click", dismiss);
  });

  function outside(e: Event) {
    const node = e.target;
    if (node instanceof Node && active && popup && !active.contains(node) && !popup.contains(node)) close();
  }
  on(document, "pointerdown", e => { keys = false; outside(e); });
  on(document, "focusin", outside);
  on(document, "keydown", e => {
    if (e.key === "Tab") keys = true;
    if (e.key === "Escape") dismiss();
  });
  on(window, "resize", locate);
  on(window, "scroll", locate);

  root.querySelectorAll<HTMLAnchorElement>(".ref, .return").forEach(a => {
    on(a, "click", e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      const target = document.getElementById(a.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      close();
      const isNote = target instanceof HTMLDetailsElement;
      if (isNote) target.open = true;
      const dest = isNote ? target.querySelector("summary") || target : target;
      dest.focus({ preventScroll: true });
      dest.scrollIntoView({ block: isNote ? "start" : "center" });
    });
  });

  function revealLinkedNote() {
    const target = notes.find(n => "#" + n.id === location.hash);
    if (target) {
      target.open = true;
      target.scrollIntoView({ block: "start" });
    }
  }
  revealLinkedNote();
  window.addEventListener("hashchange", revealLinkedNote);
  let prior: boolean[] = [];
  function forPrint() {
    close();
    prior = notes.map(n => n.open);
    notes.forEach(n => { n.open = true; });
  }
  function restore() { notes.forEach((n,i) => { if (i < prior.length) n.open = prior[i]; }); }
  window.addEventListener("beforeprint", forPrint);
  window.addEventListener("afterprint", restore);
  return () => {
    close();
    disposers.forEach(remove => remove());
    window.removeEventListener("hashchange", revealLinkedNote);
    window.removeEventListener("beforeprint", forPrint);
    window.removeEventListener("afterprint", restore);
  };
}
