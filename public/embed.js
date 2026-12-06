(function () {
  const script = document.currentScript;
  if (!script) return;

  const appOrigin = new URL(script.src).origin;

  // data-lang="en" on the script tag selects the English form.
  const english = script.dataset.lang === "en";

  const iframe = document.createElement("iframe");
  iframe.src = `${appOrigin}${english ? "/en" : ""}/embed`;
  iframe.title = english
    ? "Contact form with an AI assistant"
    : "Kontaktní formulář s AI asistentem";
  // The copy-conversation-link button needs clipboard access inside the iframe.
  iframe.allow = "clipboard-write";
  iframe.style.cssText = "display:block;width:100%;height:640px;border:0;";
  script.after(iframe);

  window.addEventListener("message", (event) => {
    // Accept heights only from our own iframe, not from other windows on the page.
    if (event.origin !== appOrigin || event.source !== iframe.contentWindow)
      return;

    const data = event.data;
    if (
      data?.type === "citovano-embed-height" &&
      typeof data.height === "number"
    ) {
      iframe.style.height = `${Math.ceil(data.height)}px`;
    }
  });
})();
