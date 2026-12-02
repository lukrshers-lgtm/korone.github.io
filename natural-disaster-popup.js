document.addEventListener("DOMContentLoaded", () => {
  const gameLink = document.querySelector(".natural-disaster-card > a");
  if (!gameLink) return;

  gameLink.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const width = Math.min(1200, screen.availWidth);
    const height = Math.min(800, screen.availHeight);
    const left = Math.max(0, screen.availLeft + (screen.availWidth - width) / 2);
    const top = Math.max(0, screen.availTop + (screen.availHeight - height) / 2);
    const popup = window.open(
      gameLink.href,
      "natural-disaster-game",
      `popup=yes,width=${width},height=${height},left=${left},top=${top}`
    );

    if (popup) popup.focus();
    else window.location.assign(gameLink.href);
  });
});
