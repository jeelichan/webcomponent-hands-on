class StudentBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    const name = this.getAttribute('name') || 'Axelle Chandra';
    const nim = this.getAttribute('nim') || '24/533796/PA/22614';

    this.shadowRoot.innerHTML = `
      <style>
        .badge {
          display: inline-block;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid #333;
          background: #fff;
          margin-bottom: 16px;
          font-family: system-ui, sans-serif;
        }
        .name {
          font-weight: 600;
          margin-right: 8px;
        }
        .nim {
          font-size: 0.9rem;
          opacity: 0.85;
        }
      </style>
      <div class="badge">
        <span class="name">${name}</span>
        <span class="nim">${nim}</span>
      </div>
    `;
  }
}

customElements.define('student-badge', StudentBadge);

