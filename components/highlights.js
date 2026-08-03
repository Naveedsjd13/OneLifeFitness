(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="h-grid">
      <div class="highlight-card">
        <div class="h-icon">
          <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" /></svg>
        </div>
        <h4>Certified Coaching</h4>
        <p>
          Train with experienced, certified coaches who help you perfect your
          technique and reach your fitness goals safely.
        </p>
      </div>

      <div class="highlight-card">
        <div class="h-icon">
          <svg viewBox="0 0 24 24"><path d="M4 10v4M20 10v4M2 12h2M20 12h2M7 7v10M17 7v10M7 12h10" /></svg>
        </div>
        <h4>Premium Equipment</h4>
        <p>
          Access modern strength machines, free weights, functional training
          zones, and a dedicated cardio area.
        </p>
      </div>

      <div class="highlight-card">
        <div class="h-icon">
          <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></svg>
        </div>
        <h4>Flexible Memberships</h4>
        <p>
          Choose monthly or long-term plans with no hidden fees and the freedom
          to upgrade whenever you like.
        </p>
      </div>

      <div class="highlight-card">
        <div class="h-icon">
          <svg viewBox="0 0 24 24"><path d="M12 3l1.6 3.9L18 8l-3.4 2.4L15.5 14 12 11.8 8.5 14l.9-3.6L6 8l4.4-1.1z" /><path d="M4 19l1 2M20 19l-1 2" /></svg>
        </div>
        <h4>Clean &amp; Hygienic</h4>
        <p>
          Our gym is cleaned throughout the day, with sanitized equipment,
          locker rooms, and showers.
        </p>
      </div>

      <div class="highlight-card">
        <div class="h-icon">
          <svg viewBox="0 0 24 24"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14M12 7C10.5 3 6 3 6 6.5S10 9 12 7zM12 7c1.5-4 6-4 6-.5S14 9 12 7z" /></svg>
        </div>
        <h4>Free Trial Session</h4>
        <p>
          Visit the gym, try the equipment, join a class, and meet our trainers
          before becoming a member.
        </p>
      </div>

      <div class="highlight-card">
        <div class="h-icon">
          <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M2 21v-1a6 6 0 016-6h2a6 6 0 016 6v1" /><circle cx="18" cy="9" r="2.5" /><path d="M22 21v-1a5 5 0 00-4-4.9" /></svg>
        </div>
        <h4>Group Classes</h4>
        <p>
          Stay motivated with HIIT, cardio, strength, and functional fitness
          classes for all experience levels.
        </p>
      </div>
    </div>
  </div>
`;

class Highlights extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-highlights", Highlights);
})();