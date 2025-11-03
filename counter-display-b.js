class CounterDisplayB extends HTMLElement {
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

  attributeChangedCallback(name, oldVal, newVal) {
    if (name === 'value' && oldVal !== newVal) {
      this.count = Number(newVal);
      this.updateCount();
    }
    if (name === 'title' && oldVal !== newVal) {
      const t = this.shadowRoot.querySelector('.title');
      if (t) t.textContent = newVal;
    }
  }

  render() {
    const title = this.getAttribute('title') || 'Counter B';
    this.shadowRoot.innerHTML = `
      <style>
        .box {
          border-radius: 12px;
          padding: 16px;
          background: #222;
          color: #f8f8f8;
          display: inline-block;
          margin-right: 12px;
        }
        .title {
          font-size: 0.9rem;
          opacity: 0.8;
        }
        .value {
          font-size: 2.2rem;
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
}

customElements.define('counter-display-b', CounterDisplayB);

