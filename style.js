(function () {
  var css = `
    /* ===== RESET & BASE ===== */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif;
      background: #f0f2f5;
      color: #1a1a2e;
      line-height: 1.6;
      min-height: 100vh;
    }

    /* ===== LAYOUT ===== */
    .container { max-width: 720px; margin: 0 auto; padding: 16px; }

    /* ===== HEADER ===== */
    header {
      background: #ffffff;
      border-bottom: 1px solid #e0e0e0;
      padding: 12px 0;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    header .container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .logo { font-size: 1.3rem; font-weight: 700; color: #1a1a2e; }
    .logo span { color: #4f46e5; }

    /* ===== HEADER ACTIONS ===== */
    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .header-actions .btn { font-size: 0.85rem; padding: 6px 14px; }

    /* ===== AVATAR ===== */
    .avatar {
      width: 36px; height: 36px; border-radius: 50%;
      background: #4f46e5; color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 1rem;
      cursor: default; user-select: none;
    }
    .user-info {
      display: flex; align-items: center; gap: 10px;
    }
    .user-name { font-size: 0.85rem; font-weight: 600; color: #1a1a2e; }

    /* ===== BUTTONS ===== */
    .btn {
      display: inline-flex; align-items: center; justify-content: center;
      border: none; border-radius: 6px; cursor: pointer;
      font-size: 0.9rem; font-weight: 500;
      padding: 8px 18px;
      transition: background 0.2s, opacity 0.2s;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary  { background: #4f46e5; color: #fff; }
    .btn-primary:hover { background: #4338ca; }
    .btn-secondary { background: #e5e7eb; color: #374151; }
    .btn-secondary:hover { background: #d1d5db; }
    .btn-danger   { background: #ef4444; color: #fff; }
    .btn-danger:hover  { background: #dc2626; }
    .btn-success  { background: #10b981; color: #fff; }
    .btn-success:hover { background: #059669; }
    .btn-sm { padding: 5px 12px; font-size: 0.8rem; }
    .btn-xs { padding: 3px 8px; font-size: 0.72rem; border-radius: 4px; }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }

    /* ===== SECTION CARD ===== */
    .section {
      background: #fff; border-radius: 10px;
      padding: 20px; margin-bottom: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }
    .section-title {
      font-size: 1rem; font-weight: 600; margin-bottom: 14px;
      color: #374151;
    }

    /* ===== FORM ===== */
    .form-group { margin-bottom: 12px; }
    .form-group label {
      display: block; font-size: 0.82rem; font-weight: 500;
      color: #4b5563; margin-bottom: 4px;
    }
    .form-group input,
    .form-group textarea,
    .form-group select {
      width: 100%; padding: 8px 12px;
      border: 1px solid #d1d5db; border-radius: 6px;
      font-size: 0.9rem; font-family: inherit;
      transition: border-color 0.2s;
    }
    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
      outline: none; border-color: #4f46e5;
      box-shadow: 0 0 0 3px rgba(79,70,229,0.12);
    }
    .form-group textarea { resize: vertical; min-height: 60px; }
    .form-row { display: flex; gap: 10px; }
    .form-row .form-group { flex: 1; }
    .form-actions { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }

    /* ===== TODO LIST ===== */
    .todo-list { list-style: none; }
    .todo-item {
      display: flex; align-items: flex-start; gap: 12px;
      padding: 12px 0; border-bottom: 1px solid #f3f4f6;
    }
    .todo-item:last-child { border-bottom: none; }
    .todo-content { flex: 1; min-width: 0; }
    .todo-title {
      font-weight: 600; font-size: 0.95rem; color: #1a1a2e;
    }
    .todo-body {
      font-size: 0.85rem; color: #6b7280; margin-top: 2px;
      white-space: pre-wrap; word-break: break-word;
    }
    .todo-actions {
      display: flex; gap: 6px; flex-shrink: 0; align-items: center;
    }

    /* ===== STATUS BADGE ===== */
    .badge {
      display: inline-block; font-size: 0.7rem; font-weight: 600;
      padding: 2px 8px; border-radius: 10px;
      text-transform: uppercase; letter-spacing: 0.3px;
    }
    .badge-pending   { background: #fef3c7; color: #92400e; }
    .badge-completed { background: #d1fae5; color: #065f46; }

    /* ===== EMPTY STATE ===== */
    .empty-state {
      text-align: center; padding: 20px; color: #9ca3af;
      font-size: 0.9rem;
    }

    /* ===== ALERT / ERROR ===== */
    .alert {
      padding: 10px 14px; border-radius: 6px; font-size: 0.85rem;
      margin-bottom: 12px; display: none;
    }
    .alert-error { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
    .alert-success { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }

    /* ===== MODAL OVERLAY ===== */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 1000;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
      padding: 16px;
    }
    .modal-overlay.hidden { display: none; }
    .modal {
      background: #fff; border-radius: 12px;
      width: 100%; max-width: 420px;
      padding: 24px; max-height: 90vh; overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
    }
    .modal-title {
      font-size: 1.1rem; font-weight: 700; margin-bottom: 16px;
      color: #1a1a2e;
    }
    .modal-close {
      float: right; background: none; border: none;
      font-size: 1.4rem; cursor: pointer; color: #9ca3af; line-height: 1;
    }
    .modal-close:hover { color: #374151; }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 480px) {
      .container { padding: 10px; }
      .section { padding: 14px; }
      .form-row { flex-direction: column; gap: 0; }
      .todo-actions { flex-wrap: wrap; }
      .user-name { display: none; }
      .modal { padding: 18px; margin: 8px; }
    }

    /* ===== LOGGED-IN GUARD ===== */
    .guest-only, .guest-only-inline,
    .user-only,  .user-only-inline { display: none; }
    body.guest .guest-only        { display: block; }
    body.guest .guest-only-inline { display: inline-flex; }
    body.user  .user-only         { display: block; }
    body.user  .user-only-inline  { display: inline-flex; }
  `;

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
})();
