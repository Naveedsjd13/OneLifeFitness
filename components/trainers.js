(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Meet the coaching team</h2>
      <p>
        Every coach here is certified, floor-tested, and genuinely
        invested in your progress.
      </p>
    </div>
    <div class="trainer-grid reveal">
      <div>
        <div class="cut trainer-media">
          <img
            src="https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=500&q=80"
            alt="Trainer Hamza Iqbal"
          />
        </div>
        <div class="trainer-name">Hamza Iqbal</div>
        <div class="trainer-role">Strength &amp; Powerlifting</div>
        <p class="trainer-quote">
          "Progress is boring in the best way — same lifts, small jumps,
          every week."
        </p>
      </div>
      <div>
        <div class="cut trainer-media">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=500&q=80"
            alt="Trainer Ayesha Raza"
          />
        </div>
        <div class="trainer-name">Ayesha Raza</div>
        <div class="trainer-role">Functional &amp; HIIT</div>
        <p class="trainer-quote">
          "I coach the movement first — the intensity takes care of itself
          after that."
        </p>
      </div>
      <div>
        <div class="cut trainer-media">
          <img
            src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=500&q=80"
            alt="Trainer Danish Malik"
          />
        </div>
        <div class="trainer-name">Danish Malik</div>
        <div class="trainer-role">Conditioning &amp; Cycling</div>
        <p class="trainer-quote">
          "Cardio doesn't have to be punishment. It just has to be
          consistent."
        </p>
      </div>
      <div>
        <div class="cut trainer-media">
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80"
            alt="Trainer Sara Khan"
          />
        </div>
        <div class="trainer-name">Sara Khan</div>
        <div class="trainer-role">Mobility &amp; Recovery</div>
        <p class="trainer-quote">
          "How you recover decides how you train next week. We treat it
          that way."
        </p>
      </div>
    </div>
  </div>
`;

class Trainers extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-trainers", Trainers);
})();