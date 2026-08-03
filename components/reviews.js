(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <div>
        <div class="eyebrow">
          <span class="slash"></span>Member feedback
        </div>
        <h2>2,400 members. One standard.</h2>
      </div>
      <p>
        Real notes from people training here every week — not picked for
        the highlight reel.
      </p>
    </div>
  </div>

  <div class="marquee-outer reveal">
    <div class="marquee-track" id="reviewTrack">
      <!-- cards injected by JS (duplicated for seamless loop) -->
    </div>
  </div>
`;

const REVIEWS = [
  {
    name: "Bilal A.",
    initials: "BA",
    stars: 5,
    quote:
      "Only gym in the area where the plates are calibrated and the coaches actually correct your setup.",
  },
  {
    name: "Mahnoor S.",
    initials: "MS",
    stars: 5,
    quote:
      "The women's floor is genuinely private. I train at 7pm without a second thought now.",
  },
  {
    name: "Usman T.",
    initials: "UT",
    stars: 5,
    quote:
      "Down 14kg in five months on Hamza's programme. No crash diet, just consistency.",
  },
  {
    name: "Hira K.",
    initials: "HK",
    stars: 4,
    quote:
      "HIIT classes are brutal in the best way. Thirty minutes and I'm done for the day.",
  },
  {
    name: "Faizan R.",
    initials: "FR",
    stars: 5,
    quote:
      "Café saves me. Post-session shake and eggs without driving anywhere.",
  },
  {
    name: "Zoya N.",
    initials: "ZN",
    stars: 5,
    quote:
      "Signed up for a trial, stayed two years. The staff remember your name and your numbers.",
  },
];

function starSvg(filled) {
  const color = filled ? "var(--blue)" : "var(--line-strong)";
  return (
    '<svg viewBox="0 0 24 24" fill="' +
    color +
    '"><path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.3l7.1-.7z"/></svg>'
  );
}

function reviewCardHtml(r) {
  let stars = "";
  for (let i = 0; i < 5; i++) stars += starSvg(i < r.stars);
  return (
    '<div class="review-card">' +
    '<div class="rq-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7.17 6C4.86 8.24 3 11.4 3 15c0 2.76 2.24 5 5 5s5-2.24 5-5-2.24-5-5-5c-.16 0-.32.01-.48.03C8.32 12.9 9.9 11 12 9.2L9.5 6C8.7 6.7 7.9 6.4 7.17 6zm10 0c-2.31 2.24-4.17 5.4-4.17 9 0 2.76 2.24 5 5 5s5-2.24 5-5-2.24-5-5-5c-.16 0-.32.01-.48.03C18.32 12.9 19.9 11 22 9.2L19.5 6c-.8.7-1.6.4-2.33 0z"/></svg></div>' +
    "<blockquote>&ldquo;" +
    r.quote +
    "&rdquo;</blockquote>" +
    '<div class="review-foot">' +
    '<div class="review-avatar">' +
    r.initials +
    "</div>" +
    "<div>" +
    '<div class="review-name">' +
    r.name +
    "</div>" +
    '<div class="review-stars">' +
    stars +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>"
  );
}

class Reviews extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    const reviewTrack = this.querySelector("#reviewTrack");
    const loopReviews = [...REVIEWS, ...REVIEWS];
    reviewTrack.innerHTML = loopReviews.map(reviewCardHtml).join("");
  }
}

customElements.define("ol-reviews", Reviews);
})();