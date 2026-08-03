(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap book-grid">
    <div class="cut book-media reveal">
      <img
        src="https://images.unsplash.com/photo-1596357395217-80de13130e92?auto=format&fit=crop&w=800&q=80"
        alt="Coach welcoming a new member"
      />
    </div>
    <div class="reveal">
      <div class="eyebrow">
        <span class="slash"></span>Free first session
      </div>
      <h2
        style="
          font-size: clamp(1.9rem, 3.4vw, 2.6rem);
          margin-bottom: 14px;
        "
      >
        Book your free trial
      </h2>
      <p
        style="
          color: var(--ink-soft);
          margin-bottom: 30px;
          max-width: 480px;
        "
      >
        No card, no pressure. Walk the floor, try a class, and talk
        through your goals with a coach.
      </p>
      <form class="book-form" id="bookingForm">
        <div class="field-row">
          <div class="field">
            <label for="bName">Full name</label
            ><input
              type="text"
              id="bName"
              required
              placeholder="Your name"
            />
          </div>
          <div class="field">
            <label for="bPhone">Phone number</label
            ><input
              type="tel"
              id="bPhone"
              required
              placeholder="03XX XXXXXXX"
            />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="bTime">Preferred time</label>
            <select id="bTime">
              <option>Morning (6AM–10AM)</option>
              <option>Afternoon (12PM–4PM)</option>
              <option>Evening (5PM–9PM)</option>
            </select>
          </div>
          <div class="field">
            <label for="bInterest">Interested in</label>
            <select id="bInterest">
              <option>Strength training</option>
              <option>Group classes</option>
              <option>Weight loss coaching</option>
              <option>Personal training</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="bNote">Anything we should know? (optional)</label
          ><input
            type="text"
            id="bNote"
            placeholder="Injuries, goals, questions..."
          />
        </div>
        <button type="submit" class="btn btn-blue btn-block">
          Request Free Trial
        </button>
      </form>
    </div>
  </div>
`;

class Booking extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    this.querySelector("#bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = this.querySelector("#bName").value.trim();
      alert(
        "Thanks" +
          (name ? ", " + name : "") +
          " — your free trial request has been received. We'll confirm your slot over WhatsApp shortly.",
      );
      e.target.reset();
    });
  }
}

customElements.define("ol-booking", Booking);
})();