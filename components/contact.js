(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Visit or reach us</h2>
      <p>On the ground floor, easy to find, easier to get to.</p>
    </div>
    <div class="contact-grid reveal">
      <div class="contact-info">
        <h3>One Life Fitness</h3>
        <p>DHA Phase 5, Lahore, Punjab, Pakistan</p>

        <div class="ci-block">
          <div class="lbl">Address</div>
          <div class="val">
            Plot 14-C, Commercial Broadway, DHA Phase 5, Lahore
          </div>
        </div>
        <div class="ci-block">
          <div class="lbl">Phone</div>
          <div class="val">
            <a href="tel:+923001234567">+92 300 123 4567</a>
          </div>
        </div>
        <div class="ci-block">
          <div class="lbl">WhatsApp</div>
          <div class="val">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener"
              >+92 300 123 4567</a
            >
          </div>
        </div>
        <div class="ci-block">
          <div class="lbl">Email</div>
          <div class="val">
            <a href="mailto:hello@onelifefitness.pk"
              >hello@onelifefitness.pk</a
            >
          </div>
        </div>
        <div class="ci-block">
          <div class="lbl">Hours</div>
          <div class="val">Mon – Sun · 6:00 AM – 11:00 PM</div>
        </div>

        <div class="contact-cta">
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener"
            class="btn btn-primary"
            >WhatsApp Us</a
          >
          <a href="tel:+923001234567" class="btn btn-outline">Call Now</a>
        </div>
      </div>
      <div class="map-frame">
        <iframe
          src="https://www.google.com/maps?q=DHA+Phase+5,+Lahore,+Pakistan&output=embed"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="One Life Fitness location on Google Maps"
        ></iframe>
      </div>
    </div>
  </div>
`;

class Contact extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-contact", Contact);
})();