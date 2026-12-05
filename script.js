const tabs = [...document.querySelectorAll(".tab")];
const panels = [...document.querySelectorAll("[data-panel-content]")];

let activePanel = panels.find((panel) => panel.classList.contains("is-active"));
let transitionTimer = null;

function setPanel(name) {
  const nextPanel = panels.find((panel) => panel.dataset.panelContent === name);
  if (!nextPanel || nextPanel === activePanel) return;

  if (transitionTimer !== null) {
    window.clearTimeout(transitionTimer);
    transitionTimer = null;
  }

  const previousPanel = activePanel;

  // Immediately discard any panel left over from an interrupted transition.
  panels.forEach((panel) => {
    if (panel !== previousPanel && panel !== nextPanel) {
      panel.hidden = true;
      panel.classList.remove("is-active", "is-exiting");
    }
  });

  if (previousPanel) {
    previousPanel.hidden = false;
    previousPanel.classList.remove("is-active");
    previousPanel.classList.add("is-exiting");
  }

  nextPanel.hidden = false;
  nextPanel.classList.remove("is-exiting");
  nextPanel.classList.add("is-active");
  activePanel = nextPanel;

  tabs.forEach((tab) => {
    const selected = tab.dataset.panel === name;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  if (previousPanel) {
    transitionTimer = window.setTimeout(() => {
      if (activePanel !== previousPanel) {
        previousPanel.hidden = true;
        previousPanel.classList.remove("is-exiting", "is-active");
      }
      transitionTimer = null;
    }, 400);
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setPanel(tab.dataset.panel));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();

    const currentIndex = tabs.indexOf(event.currentTarget);
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + offset + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];

    nextTab.focus();
    setPanel(nextTab.dataset.panel);
  });
});

document.querySelectorAll("[data-go]").forEach((control) => {
  control.addEventListener("click", (event) => {
    if (control instanceof HTMLAnchorElement) event.preventDefault();
    setPanel(control.dataset.go);
  });
});
