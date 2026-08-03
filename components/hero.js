(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="hero-grid">
    <div>
      <div class="eyebrow">
        <span class="slash"></span>Strength · Conditioning · Coaching
      </div>
      <h1>
        YOU GET<br />ONE LIFE.<br /><span class="accent"
          >TRAIN LIKE IT.</span
        >
      </h1>
      <p class="hero-sub">
        A no-nonsense training floor in the heart of Lahore — real
        equipment, certified coaches, and a plan built around your goals,
        not a trend.
      </p>
      <div class="hero-ctas">
        <a href="#booking" class="btn btn-blue">Book Free Trial</a>
        <a href="#membership" class="btn btn-outline">View Membership</a>
      </div>
    </div>
    <div class="cut hero-media">
      <img
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
        alt="Member training on the gym floor at One Life Fitness"
      />
    </div>
  </div>
`;

class Hero extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-hero", Hero);
})();