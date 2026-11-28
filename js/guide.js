(() => {
  // Les lignes sont écrites dans le HTML : la table reste lisible sans
  // JavaScript et indexable par les moteurs. Ce script ne fait que filtrer.
  const rows = [...document.querySelectorAll("#shortcuts-body tr")];
  const search = document.getElementById("shortcuts-search");
  const count = document.getElementById("shortcuts-count");
  const empty = document.getElementById("shortcuts-empty");
  const tabs = [...document.querySelectorAll(".shortcut-tab")];
  let category = "all";
  const language = document.documentElement.lang;
  function render() {
    if (!rows.length) return;
    const query = search?.value.trim().toLocaleLowerCase(language) || "";
    let visible = 0;
    for (const row of rows) {
      const matches = (category === "all" || row.dataset.category === category)
        && (!query || row.textContent.toLocaleLowerCase(language).includes(query));
      row.hidden = !matches;
      if (matches) visible += 1;
    }
    if (count) count.textContent = language === "fr"
      ? `${visible} commande${visible > 1 ? "s" : ""}`
      : `${visible} command${visible === 1 ? "" : "s"}`;
    empty?.classList.toggle("hidden", visible !== 0);
  }
  search?.addEventListener("input", render);
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    category = tab.dataset.category || "all";
    tabs.forEach((other) => { const active = other === tab; other.setAttribute("aria-selected", String(active)); other.classList.toggle("bg-accent", active); other.classList.toggle("text-[#061a1e]", active); other.classList.toggle("border", !active); other.classList.toggle("border-border", !active); other.classList.toggle("bg-raised", !active); other.classList.toggle("text-muted", !active); });
    render();
  }));
  render();
  const smartTabs = [...document.querySelectorAll(".smart-tab")];
  function selectSmartTab(tab) {
    smartTabs.forEach((other) => { const active = other === tab; other.setAttribute("aria-selected", String(active)); other.tabIndex = active ? 0 : -1; other.classList.toggle("bg-accent", active); other.classList.toggle("text-[#061a1e]", active); other.classList.toggle("border", !active); other.classList.toggle("border-border", !active); other.classList.toggle("bg-raised", !active); other.classList.toggle("text-muted", !active); const panel = document.getElementById(other.getAttribute("aria-controls")); if (panel) panel.hidden = !active; });
  }
  smartTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectSmartTab(tab));
    tab.addEventListener("keydown", (event) => { if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return; event.preventDefault(); let next = index; if (event.key === "ArrowLeft") next = (index - 1 + smartTabs.length) % smartTabs.length; if (event.key === "ArrowRight") next = (index + 1) % smartTabs.length; if (event.key === "Home") next = 0; if (event.key === "End") next = smartTabs.length - 1; selectSmartTab(smartTabs[next]); smartTabs[next].focus(); });
  });

})();
