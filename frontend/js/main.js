const extendBtn = document.getElementById("extendBtn");
const extra = document.getElementById("extra");

setTimeout(() => {
  extendBtn.classList.remove("hidden");
}, 4200);

extendBtn.addEventListener("click", () => {
  extra.classList.toggle("hidden");
});
