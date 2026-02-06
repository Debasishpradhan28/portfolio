const links = document.querySelectorAll("a");
const page = document.getElementById("page-turn");

links.forEach(link => {
  if (link.href && !link.href.includes("#")) {
    link.addEventListener("click", e => {
      e.preventDefault();
      const url = link.href;
      page.classList.add("active");

      setTimeout(() => {
        window.location.href = url;
      }, 500);
    });
  }
});
