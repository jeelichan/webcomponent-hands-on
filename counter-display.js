class CounterDisplay extends HTMLElement {
  static get observedAttributes() {
    return ['value', 'title'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.count = parseInt(this.getAttribute('value') || '0', 10);
    this.render();
  }

  get value() {
    return this.count;
  }

  set value(v) {
    this.count = Number(v);
    this.updateCount();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'value' && oldValue !== newValue) {
      this.count = Number(newValue);
      this.updateCount();
    }
    if (name === 'title' && oldValue !== newValue) {
      this.updateTitle();
    }
  }

  render() {
    const title = this.getAttribute('title') || 'Counter';
    this.shadowRoot.innerHTML = `
      <style>
        .box {
          border: 1px solid #ccc;
          border-radius: 8px;
          padding: 12px 16px;
          display: inline-block;
          background: #fff;
          margin-right: 12px;
        }
        .title {
          font-size: 0.9rem;
          color: #555;
        }
        .value {
          font-size: 2rem;
          font-weight: bold;
        }
      </style>
      <div class="box">
        <div class="title">${title}</div>
        <div class="value" id="value">${this.count}</div>
      </div>
    `;
  }

  updateCount() {
    const el = this.shadowRoot.getElementById('value');
    if (el) el.textContent = this.count;
  }

  updateTitle() {
    const titleEl = this.shadowRoot.querySelector('.title');
    if (titleEl) {
      titleEl.textContent = this.getAttribute('title') || 'Counter';
    }
  }
}

customElements.define('counter-display', CounterDisplay);

