// Header Scroll Function
window.addEventListener("scroll", function () {

  const header = document.querySelector(".header");

  if (!header) return; // agar header na mile to error na aaye

  if (window.scrollY > 50) {
    header.classList.add("fixed-header", "animated", "slideInDown");
  } else {
    header.classList.remove("fixed-header", "animated", "slideInDown");
  }

});
// End