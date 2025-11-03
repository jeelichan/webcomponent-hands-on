class CounterControlsB extends HTMLElement {
  static get observedAttributes() {
    return ['target'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.targetId = this.getAttribute('target') || null;
    this.render();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (name === 'target') {
      this.targetId = newVal;
    }
  }

  get targetElement() {
    if (!this.targetId) return null;
    return document.getElementById(this.targetId);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .controls {
          display: inline-flex;
          gap: 8px;
          align-items: center;
        }
        button {
          padding: 6px 10px;
          border-radius: 4px;
          border: 1px solid #444;
          background: #333;
          color: #f8f8f8;
          cursor: pointer;
        }
        button:hover {
          background: #555;
        }
      </style>
      <div class="controls">
        <button id="dec">-5</button>
        <button id="inc">+5</button>
      </div>
    `;

    this.shadowRoot.getElementById('inc')
      .addEventListener('click', () => this.changeBy(5));
    this.shadowRoot.getElementById('dec')
      .addEventListener('click', () => this.changeBy(-5));
  }

  changeBy(delta) {
    const target = this.targetElement;
    if (!target) return;
    const current = parseInt(target.value, 10) || 0;
    target.value = current + delta;
  }
}

customElements.define('counter-controls-b', CounterControlsB);

