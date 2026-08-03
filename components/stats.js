(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="stat-row">
      <div class="stat-card">
        <div class="num">1,200+</div>
        <div class="lbl">Active Members</div>
      </div>

      <div class="stat-card">
        <div class="num">14</div>
        <div class="lbl">Certified Trainers</div>
      </div>

      <div class="stat-card">
        <div class="num">7+</div>
        <div class="lbl">Years of Experience</div>
      </div>

      <div class="stat-card">
        <div class="num">6AM – 11PM</div>
        <div class="lbl">Open Every Day</div>
      </div>
    </div>
  </div>
`;

class Stats extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-stats", Stats);
})();