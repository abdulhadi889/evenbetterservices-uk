(() => {
  const announce = document.querySelector("[data-cart-count]");
  if (!announce) return;

  document.addEventListener("shopify:section:load", () => {
    // Theme editor refresh hook
  });
})();
