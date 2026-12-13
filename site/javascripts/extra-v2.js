function connectSlamRows() {
  const heading =
    document.getElementById("slamy-poetyckie-w-ktorych-wystapilam") ||
    Array.from(document.querySelectorAll("h2")).find((item) =>
      item.textContent.trim().startsWith("Slamy poetyckie, w których"),
    );
  if (!heading) return;

  const table = heading.nextElementSibling?.tagName === "TABLE"
    ? heading.nextElementSibling
    : heading.parentElement?.querySelector("table");
  if (!table) return;

  table.querySelectorAll("tbody tr").forEach((row) => {
    const link = row.querySelector("a[href]");
    if (!link) return;

    row.dataset.slamLink = "true";
    row.tabIndex = 0;
    row.setAttribute("role", "link");
    row.setAttribute("aria-label", `Przejdź do: ${link.textContent.trim()}`);

    row.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      link.click();
    });

    row.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      link.click();
    });
  });
}

document.addEventListener("DOMContentLoaded", connectSlamRows);

if (window.document$) {
  window.document$.subscribe(connectSlamRows);
}
