(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap footer-top">
    <div class="f-brand">
      <a href="#top" class="logo">
        <svg
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M14 20 L26 8 L26 52 L18 52 L18 20 Z" fill="#0e6fff" />
          <path
            d="M30 52 L30 8 L40 8 L40 44 L52 44 L44 52 Z"
            fill="#ffffff"
          />
        </svg>
        <span class="word"
          >ONE LIFE<br /><small>FITNESS · LAHORE</small></span
        >
      </a>
      <p>
        A strength-first gym in DHA Phase 5, Lahore. Certified coaching,
        honest programming, no gimmicks.
      </p>
      <div class="f-social">
        <a href="#" aria-label="Instagram">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            stroke-width="1.8"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" />
          </svg>
        </a>
        <a href="#" aria-label="Facebook">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            stroke-width="1.8"
          >
            <path
              d="M15 8h2V4h-3a4 4 0 0 0-4 4v3H7v4h3v9h4v-9h3l1-4h-4V8a1 1 0 0 1 1-1z"
            />
          </svg>
        </a>
        <a href="#" aria-label="YouTube">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            stroke-width="1.8"
          >
            <rect x="2" y="6" width="20" height="12" rx="3" />
            <path d="M11 10l4 2-4 2z" fill="#fff" stroke="none" />
          </svg>
        </a>
      </div>
    </div>

    <div class="f-col">
      <h5>Explore</h5>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#facilities">Facilities</a></li>
        <li><a href="#trainers">Trainers</a></li>
        <li><a href="#gallery">Gallery</a></li>
      </ul>
    </div>

    <div class="f-col">
      <h5>Membership</h5>
      <ul>
        <li><a href="#membership">Basic</a></li>
        <li><a href="#membership">Pro</a></li>
        <li><a href="#membership">Elite</a></li>
        <li><a href="#booking">Free trial</a></li>
      </ul>
    </div>

    <div class="f-col">
      <h5>Hours</h5>
      <ul class="f-hours">
        <li><span>Mon – Fri</span><span>6AM – 11PM</span></li>
        <li><span>Saturday</span><span>7AM – 10PM</span></li>
        <li><span>Sunday</span><span>8AM – 8PM</span></li>
      </ul>
    </div>

    <div class="f-col">
      <h5>Stay in the loop</h5>
      <p
        style="
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.86rem;
          margin-bottom: 14px;
        "
      >
        Programming tips and class updates, once a month.
      </p>
      <form class="f-news" id="newsForm">
        <input type="email" placeholder="Email address" required />
        <button type="submit">Join</button>
      </form>
    </div>
  </div>

  <div class="wrap footer-bottom">
    <span>© 2026 One Life Fitness. All rights reserved.</span>
    <div class="fb-links">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
      <a href="tel:+923001234567">+92 300 123 4567</a>
    </div>
  </div>
`;

class SiteFooter extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    this.querySelector("#newsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      alert("You're on the list — thanks for signing up.");
      e.target.reset();
    });
  }
}

customElements.define("ol-footer", SiteFooter);
})();