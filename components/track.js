(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Track your journey</h2>
      <p>
        Quick, no-signup tools to check in on where you're starting from.
        Members get the full version in the One Life app.
      </p>
    </div>

    <div class="track-grid reveal">
      <!-- BMI Calculator -->
      <div class="tool-card">
        <div class="tool-head">
          <h3>BMI Calculator</h3>
          <span class="tool-num">Tool 01</span>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="bmiHeight">Height (cm)</label
            ><input
              type="number"
              id="bmiHeight"
              placeholder="175"
              min="100"
              max="250"
            />
          </div>
          <div class="field">
            <label for="bmiWeight">Weight (kg)</label
            ><input
              type="number"
              id="bmiWeight"
              placeholder="72"
              min="30"
              max="250"
            />
          </div>
        </div>
        <button
          class="btn btn-outline btn-block"
          id="calcBmi"
          type="button"
        >
          Calculate
        </button>
        <div class="ring-wrap">
          <div class="ring-figure">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle class="ring-track" cx="70" cy="70" r="58"></circle>
              <circle
                class="ring-prog"
                id="bmiRing"
                cx="70"
                cy="70"
                r="58"
                stroke-dasharray="0 364.4"
              ></circle>
            </svg>
            <div class="ring-text">
              <span class="big" id="bmiValue">—</span
              ><span class="tag" id="bmiTag">Enter details</span>
            </div>
          </div>
        </div>
        <p class="tool-result">
          A general indicator only — not a diagnosis. Ask a coach for a
          full assessment.
        </p>
      </div>

      <!-- Calorie Burn Estimator -->
      <div class="tool-card">
        <div class="tool-head">
          <h3>Calorie Burn Estimator</h3>
          <span class="tool-num">Tool 02</span>
        </div>
        <div class="field">
          <label for="calActivity">Activity</label>
          <select id="calActivity">
            <option value="3.5">Walking</option>
            <option value="9.8">Running</option>
            <option value="7.5">Cycling</option>
            <option value="6.0">Strength training</option>
            <option value="8.0">HIIT</option>
            <option value="2.5">Yoga</option>
          </select>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="calWeight">Weight (kg)</label
            ><input
              type="number"
              id="calWeight"
              placeholder="72"
              min="30"
              max="250"
            />
          </div>
          <div class="field">
            <label for="calMins">Duration (min)</label
            ><input
              type="number"
              id="calMins"
              placeholder="45"
              min="5"
              max="240"
            />
          </div>
        </div>
        <button
          class="btn btn-outline btn-block"
          id="calcCal"
          type="button"
        >
          Estimate
        </button>
        <div class="ring-wrap">
          <div class="ring-figure">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle class="ring-track" cx="70" cy="70" r="58"></circle>
              <circle
                class="ring-prog"
                id="calRing"
                cx="70"
                cy="70"
                r="58"
                stroke-dasharray="0 364.4"
              ></circle>
            </svg>
            <div class="ring-text">
              <span class="big" id="calValue">—</span
              ><span class="tag">kcal</span>
            </div>
          </div>
        </div>
        <p class="tool-result">
          Estimated using standard MET values — actual burn varies by
          intensity.
        </p>
      </div>

      <!-- Water Tracker -->
      <div class="tool-card">
        <div class="tool-head">
          <h3>Daily Water Intake</h3>
          <span class="tool-num">Tool 03</span>
        </div>
        <p class="tool-result" style="margin-top: 0 0 4px">
          Tap a glass as you drink — goal is 8 glasses a day.
        </p>
        <div class="water-row" id="waterRow"></div>
        <div class="ring-wrap" style="margin-top: 6px">
          <div class="ring-figure">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle class="ring-track" cx="70" cy="70" r="58"></circle>
              <circle
                class="ring-prog"
                id="waterRing"
                cx="70"
                cy="70"
                r="58"
                stroke-dasharray="0 364.4"
              ></circle>
            </svg>
            <div class="ring-text">
              <span class="big" id="waterValue">0/8</span
              ><span class="tag">glasses</span>
            </div>
          </div>
        </div>
        <div class="water-actions">
          <button type="button" id="waterReset">Reset</button>
        </div>
      </div>
    </div>
  </div>
`;

const RING_C = 2 * Math.PI * 58; // ~364.4
function setRing(el, pct, color) {
  const clamped = Math.max(0, Math.min(100, pct));
  el.style.strokeDasharray = (clamped / 100) * RING_C + " " + RING_C;
  if (color) el.style.stroke = color;
}

class Track extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));

    this._bmi();
    this._calorie();
    this._water();
  }

  _bmi() {
    this.querySelector("#calcBmi").addEventListener("click", () => {
      const h = parseFloat(this.querySelector("#bmiHeight").value);
      const w = parseFloat(this.querySelector("#bmiWeight").value);
      const ring = this.querySelector("#bmiRing");
      const val = this.querySelector("#bmiValue");
      const tag = this.querySelector("#bmiTag");
      if (!h || !w) {
        tag.textContent = "Enter height & weight";
        return;
      }
      const m = h / 100;
      const bmi = w / (m * m);
      const bmiRounded = Math.round(bmi * 10) / 10;
      val.textContent = bmiRounded;
      let category, color;
      if (bmi < 18.5) {
        category = "Underweight";
        color = "#8fb8ff";
      } else if (bmi < 25) {
        category = "Normal range";
        color = "#0e6fff";
      } else if (bmi < 30) {
        category = "Overweight";
        color = "#0b0b0c";
      } else {
        category = "Obese range";
        color = "#0b0b0c";
      }
      tag.textContent = category;
      const pct = Math.max(0, Math.min(100, ((bmi - 15) / (35 - 15)) * 100));
      setRing(ring, pct, color);
    });
  }

  _calorie() {
    this.querySelector("#calcCal").addEventListener("click", () => {
      const met = parseFloat(this.querySelector("#calActivity").value);
      const w = parseFloat(this.querySelector("#calWeight").value);
      const mins = parseFloat(this.querySelector("#calMins").value);
      const ring = this.querySelector("#calRing");
      const val = this.querySelector("#calValue");
      if (!w || !mins) {
        val.textContent = "—";
        return;
      }
      const kcal = Math.round(((met * 3.5 * w) / 200) * mins);
      val.textContent = kcal;
      const pct = Math.max(0, Math.min(100, (kcal / 900) * 100));
      setRing(ring, pct, "#0e6fff");
    });
  }

  _water() {
    const waterRow = this.querySelector("#waterRow");
    const waterRing = this.querySelector("#waterRing");
    const waterValue = this.querySelector("#waterValue");
    const GOAL = 8;
    let filled = 0;
    for (let i = 0; i < GOAL; i++) {
      const g = document.createElement("div");
      g.className = "glass";
      g.dataset.index = i;
      g.addEventListener("click", () => {
        filled = i < filled ? i : i + 1;
        renderWater();
      });
      waterRow.appendChild(g);
    }
    const renderWater = () => {
      [...waterRow.children].forEach((g, i) =>
        g.classList.toggle("filled", i < filled),
      );
      waterValue.textContent = filled + "/" + GOAL;
      setRing(waterRing, (filled / GOAL) * 100, "#0e6fff");
    };
    this.querySelector("#waterReset").addEventListener("click", () => {
      filled = 0;
      renderWater();
    });
    renderWater();
  }
}

customElements.define("ol-track", Track);
})();