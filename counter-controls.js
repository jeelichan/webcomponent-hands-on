class CounterControls extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.render();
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
          border: 1px solid #ccc;
          background: #eee;
          cursor: pointer;
        }
        button:hover {
          background: #ddd;
        }
      </style>
      <div class="controls">
        <button id="dec">-</button>
        <button id="inc">+</button>
      </div>
    `;

    this.shadowRoot.getElementById('inc')
      .addEventListener('click', () => this.emitChange(1));
    this.shadowRoot.getElementById('dec')
      .addEventListener('click', () => this.emitChange(-1));
  }

  emitChange(delta) {
    this.dispatchEvent(new CustomEvent('count-change', {
      bubbles: true,
      composed: true,
      detail: { delta }
    }));
  }
}

customElements.define('counter-controls', CounterControls);

