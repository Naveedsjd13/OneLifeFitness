(() => {
const template = document.createElement("template");
template.innerHTML = `
  <nav class="nav wrap">
    <a href="#top" class="logo" aria-label="One Life Fitness home">
      <svg
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M14 20 L26 8 L26 52 L18 52 L18 20 Z" fill="#0e6fff" />
        <path
          d="M30 52 L30 8 L40 8 L40 44 L52 44 L44 52 Z"
          fill="#0b0b0c"
        />
      </svg>
      <span class="word"
        >ONE LIFE<br /><small>FITNESS · LAHORE</small></span
      >
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="#about">About</a></li>
      <li><a href="#facilities">Facilities</a></li>
      <li><a href="#membership">Membership</a></li>
      <li><a href="#trainers">Trainers</a></li>
      <li><a href="#reviews">Reviews</a></li>
      <li><a href="#track">Track</a></li>
      <li><a href="#gallery">Gallery</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <a href="#booking" class="btn btn-primary nav-cta">Book Free Trial</a>
      <button
        class="burger"
        id="burger"
        aria-label="Toggle menu"
        aria-expanded="false"
      >
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
`;

class SiteHeader extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    const burger = this.querySelector("#burger");
    const navLinks = this.querySelector("#navLinks");
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burger.setAttribute("aria-expanded", false);
      }),
    );
  }
}

customElements.define("ol-header", SiteHeader);
})();