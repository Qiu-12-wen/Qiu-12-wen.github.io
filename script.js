(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const header = $("#siteHeader");
  const nav = $("#navLinks");
  const navLinks = $$("#navLinks > a");
  const navMarker = $("#navMarker");
  const sections = $$("main > section[id]");
  const progress = $("#readingProgress");
  const cards = $$(".project-card");
  const dialog = $("#projectDialog");
  const toast = $("#toast");
  let activeSection = "";
  let scrollFrame = 0;
  let toastTimer;
  let dialogTrigger = null;
  let savedOverflow = "";
  let savedPaddingRight = "";
  let ambientEnabled = true;
  const copyTimers = new WeakMap();
  const copyMarkup = new WeakMap();

  const projects = {
    campus: {
      number: "01 / CAMPUS PROJECT",
      title: "校园失物招领小程序",
      description: "从校园生活里的小问题出发，尝试用代码连接失物与它的主人。",
      tags: ["微信小程序", "Vue3", "校园应用"],
      records: [
        ["项目方向", "面向校园场景的失物招领小程序。"],
        ["相关经历", "在互联网+创新创业大赛中，作为项目负责人带领 5 人团队开发，获得校级奖项。"],
        ["关于封面", "封面为设计示意，用来表达项目方向，并非实际运行截图。"],
      ],
    },
    assistant: {
      number: "02 / AI EXPLORATION",
      title: "AI 智能学习助手",
      description: "把对 AI 的好奇心，放进一个和学习有关的项目里。",
      tags: ["React", "Web 应用", "AI 应用"],
      records: [
        ["项目方向", "基于 AI 的智能学习助手，以 Web 应用的形式呈现。"],
        [
          "相关经历",
          "主持省级大学生创新创业训练项目，负责前端开发与 UI 设计，项目成功结项并获得优秀。",
        ],
        ["关于封面", "对话界面为设计示意，具体能力以项目实际实现为准。"],
      ],
    },
    music: {
      number: "03 / DESKTOP APPLICATION",
      title: "音乐播放器",
      description: "一次关于桌面应用与音乐体验的探索，让喜欢的旋律陪伴日常。",
      tags: ["Electron", "桌面应用", "音乐"],
      records: [
        ["项目方向", "使用 Electron 构建的音乐播放器个人作品。"],
        ["技术选择", "探索使用 Web 技术构建桌面应用的方式。"],
        ["关于封面", "封面为播放器界面示意，不代表实际曲库或播放状态。"],
      ],
    },
    portfolio: {
      number: "04 / PERSONAL SPACE",
      title: "个人作品集网站",
      description: "你正在翻阅的这一页，也是我持续打磨的个人作品。",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      records: [
        ["项目方向", "以樱花手帐为灵感，记录个人经历、开发技能和作品。"],
        ["交互设计", "作品筛选、项目档案、书签导航、复制反馈与适配减少动态效果的卡片交互。"],
        ["实现方式", "使用原生 HTML、CSS 与 JavaScript，适配桌面和移动端。"],
      ],
      source: "https://github.com/Qiu-12-wen/Qiu-12-wen.github.io",
    },
  };

  function moveMarker(link) {
    if (!link) return;
    navMarker.style.width = link.offsetWidth + "px";
    navMarker.style.transform = "translateX(" + link.offsetLeft + "px)";
    navMarker.classList.add("is-ready");
  }

  function updateScroll() {
    scrollFrame = 0;
    const y = window.scrollY;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform =
      "scaleX(" + (distance > 0 ? Math.min(1, Math.max(0, y / distance)) : 0) + ")";
    header.classList.toggle("is-scrolled", y > 24);
    let current = sections[0];
    const threshold = header.getBoundingClientRect().height + 90;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= threshold) current = section;
    });
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 8)
      current = sections[sections.length - 1];
    if (current && current.id !== activeSection) {
      activeSection = current.id;
      navLinks.forEach((link) => {
        const active = link.hash === "#" + activeSection;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
        if (active) moveMarker(link);
      });
    }
  }

  function queueScrollUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }
  window.addEventListener("scroll", queueScrollUpdate, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      moveMarker($("#navLinks > a.active"));
      queueScrollUpdate();
    },
    { passive: true },
  );
  if ("ResizeObserver" in window) {
    const layoutObserver = new ResizeObserver(() => {
      moveMarker($("#navLinks > a.active"));
      queueScrollUpdate();
    });
    layoutObserver.observe(nav);
    layoutObserver.observe(document.body);
  }
  navLinks.forEach((link) => link.addEventListener("click", () => moveMarker(link)));
  updateScroll();
  moveMarker($("#navLinks > a.active"));

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    document.documentElement.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px 30px 0px" },
    );
    $$(".reveal").forEach((element) => revealObserver.observe(element));
    $$(".skill-card").forEach((element, index) =>
      element.style.setProperty("--reveal-delay", index * 65 + "ms"),
    );
  }

  const filterNames = {
    all: "全部",
    vue: "Vue",
    react: "React",
    electron: "Electron",
    html: "HTML / CSS",
    ai: "AI 应用",
  };
  function applyFilter(filter) {
    if (!(filter in filterNames)) return;
    let count = 0;
    cards.forEach((card) => {
      const matches = filter === "all" || card.dataset.skills.split(" ").includes(filter);
      card.hidden = !matches;
      if (matches) {
        count += 1;
        card.classList.add("is-revealed");
      }
    });
    $$("[data-filter]").forEach((button) => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle("is-active", selected);
      if (button.hasAttribute("aria-pressed"))
        button.setAttribute("aria-pressed", String(selected));
    });
    $("#filterStatus").textContent =
      filter === "all"
        ? count + " 件作品 · 点击卡片翻开档案"
        : filterNames[filter] + " · 找到 " + count + " 件关联作品";
    $("#skillConnection").hidden = filter === "all";
    $("#skillConnectionText").textContent =
      filterNames[filter] + " → " + count + " 件关联作品已点亮";
    queueScrollUpdate();
  }
  $$("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => applyFilter(button.dataset.filter)),
  );

  // Decorative tilt is optional; all project information remains accessible by click and keyboard.
  cards.forEach((card) => {
    const surface = $(".project-open", card);
    let tiltFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    function resetTilt() {
      if (tiltFrame) cancelAnimationFrame(tiltFrame);
      tiltFrame = 0;
      surface.style.removeProperty("--rx");
      surface.style.removeProperty("--ry");
    }
    surface.addEventListener("pointermove", (event) => {
      if (!finePointer.matches || reducedMotion.matches || event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
      if (!tiltFrame)
        tiltFrame = requestAnimationFrame(() => {
          tiltFrame = 0;
          surface.style.setProperty("--rx", (-pointerY * 5).toFixed(2) + "deg");
          surface.style.setProperty("--ry", (pointerX * 5).toFixed(2) + "deg");
        });
    });
    surface.addEventListener("pointerleave", resetTilt);
    surface.addEventListener("blur", resetTilt);
    reducedMotion.addEventListener("change", resetTilt);
  });

  function makeText(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function closeProject() {
    if (dialog.open) dialog.close();
  }
  function openProject(id, trigger) {
    const project = projects[id];
    if (!project) return;
    if (typeof dialog.showModal !== "function") {
      notify("请使用支持项目弹窗的现代浏览器；项目简介也可在卡片中查看。");
      return;
    }
    dialogTrigger = trigger;
    $("#dialogEyebrow").textContent = project.number;
    $("#dialogTitle").textContent = project.title;
    $("#dialogDescription").textContent = project.description;
    $("#dialogTags").replaceChildren(...project.tags.map((tag) => makeText("span", tag)));
    $("#dialogRecords").replaceChildren(
      ...project.records.map(([title, text]) => {
        const record = document.createElement("div");
        record.append(makeText("h3", title), makeText("p", text));
        return record;
      }),
    );
    const preview = $(".project-art", trigger).cloneNode(true);
    $("#dialogPreview").replaceChildren(preview);
    const actions = $("#dialogActions");
    actions.replaceChildren();
    if (project.source) {
      const source = makeText("a", "查看网站源码 ↗");
      source.href = project.source;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      actions.append(source);
    }
    const returnButton = makeText("button", "合上档案，继续翻阅 →");
    returnButton.type = "button";
    returnButton.addEventListener("click", closeProject);
    actions.append(returnButton);
    savedOverflow = document.body.style.overflow;
    savedPaddingRight = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbar > 0) document.body.style.paddingRight = scrollbar + "px";
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.scrollTop = 0;
    syncAmbient();
  }
  $$("[data-open-project]").forEach((button) =>
    button.addEventListener("click", () => openProject(button.dataset.openProject, button)),
  );
  $("#dialogClose").addEventListener("click", closeProject);
  let backdropPress = false;
  dialog.addEventListener("pointerdown", (event) => {
    backdropPress = event.target === dialog;
  });
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (backdropPress && event.target === dialog && outside) closeProject();
    backdropPress = false;
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = savedOverflow;
    document.body.style.paddingRight = savedPaddingRight;
    if (dialogTrigger && document.contains(dialogTrigger))
      dialogTrigger.focus({ preventScroll: true });
    syncAmbient();
    queueScrollUpdate();
  });

  function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        /* Try the local-file-compatible fallback. */
      }
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.cssText = "position:fixed;left:0;top:0;opacity:0;width:1px;height:1px;";
    const previousFocus = document.activeElement;
    document.body.append(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    textarea.remove();
    if (previousFocus && typeof previousFocus.focus === "function")
      previousFocus.focus({ preventScroll: true });
    return copied;
  }

  $$("[data-copy]").forEach((button) => {
    copyMarkup.set(button, button.innerHTML);
    button.setAttribute("title", "复制" + button.dataset.label + "：" + button.dataset.copy);
    button.addEventListener("click", async () => {
      if (button.disabled) return;
      button.disabled = true;
      const success = await copyText(button.dataset.copy);
      button.disabled = false;
      if (!success) {
        notify("未能自动复制，请手动复制" + button.dataset.label + "：" + button.dataset.copy);
        return;
      }
      clearTimeout(copyTimers.get(button));
      button.classList.add("is-copied");
      const label = $(".contact-btn-label", button);
      label.replaceChildren(
        document.createTextNode("已复制 ✓"),
        makeText("span", button.dataset.copy),
      );
      const use = $(".contact-icon use", button);
      use.setAttribute("href", "#i-check");
      notify(button.dataset.label + "已复制，期待收到你的消息。");
      copyTimers.set(
        button,
        setTimeout(() => {
          button.innerHTML = copyMarkup.get(button);
          button.classList.remove("is-copied");
        }, 2600),
      );
    });
  });

  const ambientToggle = $("#ambientToggle");
  const sakura = $("#sakuraBg");
  try {
    ambientEnabled = localStorage.getItem("sakura-ambient") !== "off";
  } catch {
    /* Storage can be unavailable in private or local-file contexts. */
  }
  function syncAmbient() {
    const enabled = ambientEnabled && !reducedMotion.matches;
    if (enabled && !sakura.childElementCount) {
      const petals = document.createDocumentFragment();
      for (let i = 0; i < 8; i += 1) {
        const petal = makeText("span", "", "petal");
        petal.style.setProperty("--left", i * 13 + 3 + "%");
        petal.style.setProperty("--duration", 19 + (i % 4) * 3 + "s");
        petal.style.setProperty("--delay", -i * 3.7 + "s");
        petals.append(petal);
      }
      sakura.append(petals);
    }
    sakura.classList.toggle("is-paused", !enabled || document.hidden || dialog.open);
    ambientToggle.setAttribute("aria-pressed", String(enabled));
    ambientToggle.disabled = reducedMotion.matches;
    ambientToggle.setAttribute(
      "title",
      reducedMotion.matches
        ? "已按系统偏好减少动态效果"
        : enabled
          ? "关闭飘落花瓣"
          : "开启飘落花瓣",
    );
    $("span", ambientToggle).textContent = reducedMotion.matches
      ? "花瓣：静"
      : enabled
        ? "花瓣：开"
        : "花瓣：关";
  }
  ambientToggle.addEventListener("click", () => {
    ambientEnabled = !ambientEnabled;
    try {
      localStorage.setItem("sakura-ambient", ambientEnabled ? "on" : "off");
    } catch {
      /* The visual toggle still works without storage. */
    }
    syncAmbient();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      document.documentElement.classList.remove("motion-ready");
      $$(".reveal").forEach((element) => element.classList.add("is-revealed"));
    }
    syncAmbient();
  });
  document.addEventListener("visibilitychange", syncAmbient);
  syncAmbient();
  $("#copyrightYear").textContent = new Date().getFullYear();
})();
