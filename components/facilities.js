(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Everything you need, on one floor.</h2>
      <p>
        Six dedicated zones, all under the same roof — no shuffling
        between locations for a full session.
      </p>
    </div>
    <div class="fac-grid reveal">
      <div class="fac-card">
        <div class="cut fac-media">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80"
            alt="Free weights and barbell zone"
          />
        </div>
        <div class="fac-body">
          <h3>Free Weight Zone</h3>
          <p>
            Full barbell range, plates up to 25kg, deadlift platforms and
            specialty bars.
          </p>
        </div>
      </div>
      <div class="fac-card">
        <div class="cut fac-media">
          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=700&q=80"
            alt="Cardio deck with treadmills and bikes"
          />
        </div>
        <div class="fac-body">
          <h3>Cardio Deck</h3>
          <p>
            Treadmills, bikes and rowers with a view over the main floor.
          </p>
        </div>
      </div>
      <div class="fac-card">
        <div class="cut fac-media">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=700&q=80"
            alt="Strength machines area"
          />
        </div>
        <div class="fac-body">
          <h3>Strength Machines</h3>
          <p>
            Plate-loaded and selectorised machines covering every major
            muscle group.
          </p>
        </div>
      </div>
      <div class="fac-card">
        <div class="cut fac-media">
          <img
            src="https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&w=700&q=80"
            alt="Group class studio"
          />
        </div>
        <div class="fac-body">
          <h3>Group Studio</h3>
          <p>
            HIIT, mobility and strength classes, capped at 14 members per
            session.
          </p>
        </div>
      </div>
      <div class="fac-card">
        <div class="cut fac-media">
          <img
            src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=700&q=80"
            alt="Recovery and stretching lounge"
          />
        </div>
        <div class="fac-body">
          <h3>Recovery Lounge</h3>
          <p>
            Foam rollers, stretch bands and a quiet space to cool down
            properly.
          </p>
        </div>
      </div>
      <div class="fac-card">
        <div class="cut fac-media">
          <img
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80"
            alt="Locker rooms and showers"
          />
        </div>
        <div class="fac-body">
          <h3>Locker &amp; Showers</h3>
          <p>
            Secure lockers, hot showers and towel service, serviced daily.
          </p>
        </div>
      </div>
    </div>
  </div>
`;

class Facilities extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-facilities", Facilities);
})();