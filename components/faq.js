(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Frequently asked</h2>
      <p>
        Still have a question? Message us on WhatsApp and we'll answer
        directly.
      </p>
    </div>
    <div class="faq-list reveal" id="faqList">
      <div class="faq-item open">
        <button class="faq-q">
          Do I need to sign a long-term contract?
          <span class="plus"></span>
        </button>
        <div class="faq-a">
          <p>
            No. All memberships run month-to-month. You can pause or
            cancel anytime at the front desk with no cancellation fee.
          </p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-q">
          Is the free trial really free? <span class="plus"></span>
        </button>
        <div class="faq-a">
          <p>
            Yes — one full session on the floor or in a class, plus a
            short chat with a coach about your goals. No card details
            required.
          </p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-q">
          What should I bring on my first visit?
          <span class="plus"></span>
        </button>
        <div class="faq-a">
          <p>
            Just yourself, gym shoes, and a water bottle. Towels and
            lockers are provided — bring your own lock or rent one at the
            desk.
          </p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-q">
          Can I upgrade or downgrade my plan later?
          <span class="plus"></span>
        </button>
        <div class="faq-a">
          <p>
            Yes, anytime. Changes take effect from your next billing cycle
            — just let the front desk know before renewal.
          </p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-q">
          Do you offer personal training outside the Elite plan?
          <span class="plus"></span>
        </button>
        <div class="faq-a">
          <p>
            Yes, one-off and package sessions are available to any member.
            Ask at the desk or message us on WhatsApp for current rates.
          </p>
        </div>
      </div>
      <div class="faq-item">
        <button class="faq-q">
          Is there parking available? <span class="plus"></span>
        </button>
        <div class="faq-a">
          <p>
            Yes, free parking is available directly outside the facility
            for members and guests.
          </p>
        </div>
      </div>
    </div>
  </div>
`;

class Faq extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    this.querySelectorAll(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      const a = item.querySelector(".faq-a");
      if (item.classList.contains("open"))
        a.style.maxHeight = a.scrollHeight + "px";
      q.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        this.querySelectorAll(".faq-item.open").forEach((o) => {
          o.classList.remove("open");
          o.querySelector(".faq-a").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          a.style.maxHeight = a.scrollHeight + "px";
        }
      });
    });
  }
}

customElements.define("ol-faq", Faq);
})();