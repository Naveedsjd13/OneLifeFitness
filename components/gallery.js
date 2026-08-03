(() => {
const template = document.createElement("template");
template.innerHTML = `
  <div class="wrap">
    <div class="section-head reveal">
      <h2>Inside One Life</h2>
      <p>
        A quick look at the floor, the classes, and the people who show up
        every day.
      </p>
    </div>
    <div class="gal-grid reveal">
      <div class="g1">
        <img
          src="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=900&q=80"
          alt="Gym floor overview"
        />
      </div>
      <div>
        <img
          src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=500&q=80"
          alt="Close up of weight plates"
        />
      </div>
      <div>
        <img
          src="https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=500&q=80"
          alt="Member mid-workout"
        />
      </div>
      <div>
        <img
          src="https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=500&q=80"
          alt="Cardio session"
        />
      </div>
      <div>
        <img
          src="https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=500&q=80"
          alt="Weight plates rack"
        />
      </div>
      <div>
        <img
          src="https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=500&q=80"
          alt="Dumbbell rack"
        />
      </div>
    </div>
  </div>
`;

class Gallery extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("ol-gallery", Gallery);
})();