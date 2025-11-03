class CombinedCounter extends HTMLElement {
  static get observedAttributes() {
    return ['value', 'title'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.count = parseInt(this.getAttribute('value') || '0', 10);
  }

  connectedCallback() {
    this.render();
    const controls = this.shadowRoot.querySelector('counter-controls');
    const display = this.shadowRoot.querySelector('counter-display');

    controls.addEventListener('count-change', (event) => {
      const delta = event.detail.delta;
      this.count += delta;
      display.value = this.count;
    });
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (!this.shadowRoot) return;
    const display = this.shadowRoot.querySelector('counter-display');
    if (!display) return;

    if (name === 'value' && oldVal !== newVal) {
      this.count = Number(newVal);
      display.value = this.count;
    }
    if (name === 'title' && oldVal !== newVal) {
      display.setAttribute('title', newVal);
    }
  }

  render() {
    const title = this.getAttribute('title') || 'Combined Counter';
    this.shadowRoot.innerHTML = `
      <style>
        .wrapper {
          border-radius: 8px;
          padding: 12px 16px;
          background: #fff;
          border: 1px solid #ccc;
          display: inline-flex;
          align-items: center;
          gap: 12px;
        }
      </style>
      <div class="wrapper">
        <counter-display title="${title}" value="${this.count}"></counter-display>
        <counter-controls></counter-controls>
      </div>
    `;
  }
}

customElements.define('combined-counter', CombinedCounter);

