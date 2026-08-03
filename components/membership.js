(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Membership plans</h2>
      <p>
        No hidden fees, no lock-in period. Switch or cancel anytime from
        the front desk.
      </p>
    </div>

    <div class="toggle-wrap reveal">
      <span id="lblMonthly" class="active">Monthly</span>
      <button
        class="switch"
        id="billSwitch"
        aria-label="Toggle annual billing"
      ></button>
      <span id="lblAnnual">Annual</span>
      <span class="save">— save 15%</span>
    </div>

    <div class="plans-grid reveal">
      <div class="plan-card">
        <div class="plan-name">Basic</div>
        <div class="plan-desc">
          For getting into a rhythm on your own schedule.
        </div>
        <div class="plan-price">
          <span class="amt" data-monthly="6,500" data-annual="5,525"
            >Rs 6,500</span
          ><span class="per">/ month</span>
        </div>
        <div
          class="plan-billed"
          data-monthly="Billed monthly"
          data-annual="Billed as Rs 66,300 / year"
        >
          Billed monthly
        </div>
        <ul class="plan-feats">
          <li><span class="tick">✓</span>Full gym floor access</li>
          <li><span class="tick">✓</span>Locker &amp; shower access</li>
          <li><span class="tick">✓</span>Standard hours (6AM–9PM)</li>
          <li><span class="tick">✓</span>Free fitness assessment</li>
        </ul>
        <a href="#booking" class="btn btn-outline btn-block"
          >Choose Basic</a
        >
      </div>

      <div class="plan-card featured">
        <div class="plan-tag">Most popular</div>
        <div class="plan-name">Pro</div>
        <div class="plan-desc">
          Full access plus classes and monthly coaching.
        </div>
        <div class="plan-price">
          <span class="amt" data-monthly="11,000" data-annual="9,350"
            >Rs 11,000</span
          ><span class="per">/ month</span>
        </div>
        <div
          class="plan-billed"
          data-monthly="Billed monthly"
          data-annual="Billed as Rs 112,200 / year"
        >
          Billed monthly
        </div>
        <ul class="plan-feats">
          <li><span class="tick">✓</span>Everything in Basic</li>
          <li><span class="tick">✓</span>Unlimited group classes</li>
          <li><span class="tick">✓</span>24/7 gym access</li>
          <li><span class="tick">✓</span>Monthly coach check-in</li>
          <li><span class="tick">✓</span>Guest pass, twice a month</li>
        </ul>
        <a href="#booking" class="btn btn-blue btn-block">Choose Pro</a>
      </div>

      <div class="plan-card">
        <div class="plan-name">Elite</div>
        <div class="plan-desc">
          Personal training built directly into your plan.
        </div>
        <div class="plan-price">
          <span class="amt" data-monthly="19,500" data-annual="16,575"
            >Rs 19,500</span
          ><span class="per">/ month</span>
        </div>
        <div
          class="plan-billed"
          data-monthly="Billed monthly"
          data-annual="Billed as Rs 198,900 / year"
        >
          Billed monthly
        </div>
        <ul class="plan-feats">
          <li><span class="tick">✓</span>Everything in Pro</li>
          <li>
            <span class="tick">✓</span>4 personal training sessions /
            month
          </li>
          <li><span class="tick">✓</span>Custom nutrition plan</li>
          <li><span class="tick">✓</span>Priority class booking</li>
        </ul>
        <a href="#booking" class="btn btn-outline btn-block"
          >Choose Elite</a
        >
      </div>
    </div>
  </div>
`;

class Membership extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    const billSwitch = this.querySelector("#billSwitch");
    const lblMonthly = this.querySelector("#lblMonthly");
    const lblAnnual = this.querySelector("#lblAnnual");
    let annual = false;
    billSwitch.addEventListener("click", () => {
      annual = !annual;
      billSwitch.classList.toggle("annual", annual);
      lblMonthly.classList.toggle("active", !annual);
      lblAnnual.classList.toggle("active", annual);
      this.querySelectorAll(".plan-price .amt").forEach((el) => {
        const val = annual ? el.dataset.annual : el.dataset.monthly;
        el.textContent = "Rs " + val;
      });
      this.querySelectorAll(".plan-billed").forEach((el) => {
        el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
      });
    });
  }
}

customElements.define("ol-membership", Membership);
})();