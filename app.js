(() => {
  "use strict";

  const main = document.querySelector("#main");
  const nav = document.querySelector("#primary-nav");
  const menu = document.querySelector(".menu-toggle");
  const mobile = window.matchMedia("(max-width: 48rem)");
  const siteTitle = document.title;
  const home = document.createDocumentFragment();
  home.append(...Array.from(main.childNodes, (node) => node.cloneNode(true)));

  const routes = new Map([
    ["#home", { content: home, title: siteTitle }],
    ["#community", { content: document.querySelector("#community-view").content, title: `Community | ${siteTitle}` }],
    ["#global", { content: document.querySelector("#global-view").content, title: `Global Network | ${siteTitle}` }],
    ["#connect", { content: document.querySelector("#connect-view").content, title: `Connect | ${siteTitle}` }],
  ]);
  const navLinks = nav.querySelectorAll('a[href^="#"]');
  let activeRoute = "#home";

  function setMenu(open, returnFocus = false) {
    menu.setAttribute("aria-expanded", String(open));
    nav.hidden = mobile.matches && !open;
    if (returnFocus && mobile.matches) menu.focus();
  }

  function syncMenu() {
    const wasInNav = nav.contains(document.activeElement);
    const wasOnMenu = document.activeElement === menu;
    menu.hidden = !mobile.matches;
    setMenu(false, wasInNav);
    if (!mobile.matches && wasOnMenu) {
      nav.querySelector('[aria-current="page"]').focus();
    }
  }

  function focusView() {
    const heading = main.querySelector("h1");
    heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function render(initial = false) {
    const hash = window.location.hash;
    const isSkipTarget = hash === "#main";
    const route = routes.has(hash) ? hash : "#home";

    if (hash && !routes.has(hash) && !isSkipTarget) {
      try {
        // Replace the invalid entry rather than making Back revisit it.
        history.replaceState(null, "", "#home");
      } catch {
        // The home view still renders if the browser restricts file: history.
      }
    }

    if (route !== activeRoute) {
      const view = routes.get(route);
      main.replaceChildren(view.content.cloneNode(true));
      main.classList.toggle("view-enter", !initial);
      document.title = view.title;
      for (const link of navLinks) {
        if (link.getAttribute("href") === route) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
      activeRoute = route;
    }

    setMenu(false);
    if (!isSkipTarget && (!initial || route !== "#home")) focusView();
  }

  menu.addEventListener("click", () => {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menu.getAttribute("aria-expanded") !== "true") return;
    event.preventDefault();
    setMenu(false, true);
  });

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    const hash = link?.getAttribute("href");

    if (hash === "#main") {
      event.preventDefault();
      setMenu(false);
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: "start" });
      return;
    }

    if (routes.has(hash) && hash === window.location.hash) {
      event.preventDefault();
      setMenu(false);
      focusView();
      return;
    }

    if (!routes.has(hash) && !event.target.closest(".site-header")) setMenu(false);
  });

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  mobile.addEventListener("change", syncMenu);
  window.addEventListener("hashchange", () => render());
  syncMenu();
  render(true);
})();
