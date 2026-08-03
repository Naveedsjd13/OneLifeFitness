(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap about-grid">
    <div class="cut about-media reveal">
      <img
        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80"
        alt="Trainer coaching a member through a barbell lift"
      />
    </div>
    <div class="about-copy reveal">
      <div class="eyebrow"><span class="slash"></span>Why One Life</div>
      <h2>A gym built for people who actually show up.</h2>
      <p>
        We built One Life Fitness around one idea: your training should
        get simpler as you get stronger, not more complicated. That means
        clear programming, coaches who know your name, and a floor that's
        never so crowded you're waiting on a rack.
      </p>
      <p>
        Whether you're here to lift heavy, lose weight, or just move
        better than you did last year — we'll meet you where you are and
        build from there.
      </p>
      <ul class="about-list">
        <li>
          <span class="mark">01</span>Structured programming for every
          membership tier
        </li>
        <li>
          <span class="mark">02</span>Small-group classes capped at 14
          members
        </li>
        <li>
          <span class="mark">03</span>Free monthly progress check-ins with
          a coach
        </li>
      </ul>
    </div>
  </div>
`;

class About extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-about", About);
})();