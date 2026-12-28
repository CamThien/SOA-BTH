(() => {
  const SERVICES = {
    auth: 'http://localhost:3000',
    product: 'http://localhost:3001',
    order: 'http://localhost:3002',
    report: 'http://localhost:3003',
  };

  const state = {
    token: localStorage.getItem('soa_token') || '',
    userName: localStorage.getItem('soa_user') || '',
    products: [],
    cart: [], // { product_id, name, unit_price, quantity, max_stock }
    orders: [],
    selectedOrder: null,
    reportOrderDetail: null,
  };

  const $ = (id) => document.getElementById(id);

  // --- Pure JS MD5 (UTF-8) for client-side password hashing ---
  function md5(str) {
    function cmn(q, a, b, x, s, t) {
      a = add32(add32(a, q), add32(x, t));
      return add32((a << s) | (a >>> (32 - s)), b);
    }
    function ff(a, b, c, d, x, s, t) { return cmn((b & c) | (~b & d), a, b, x, s, t); }
    function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & ~d), a, b, x, s, t); }
    function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
    function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | ~d), a, b, x, s, t); }
    function add32(a, b) { return (a + b) & 0xffffffff; }

    function md5cycle(x, k) {
      let [a, b, c, d] = x;
      a = ff(a, b, c, d, k[0], 7, -680876936); d = ff(d, a, b, c, k[1], 12, -389564586);
      c = ff(c, d, a, b, k[2], 17, 606105819); b = ff(b, c, d, a, k[3], 22, -1044525330);
      a = ff(a, b, c, d, k[4], 7, -176418897); d = ff(d, a, b, c, k[5], 12, 1200080426);
      c = ff(c, d, a, b, k[6], 17, -1473231341); b = ff(b, c, d, a, k[7], 22, -45705983);
      a = ff(a, b, c, d, k[8], 7, 1770035416); d = ff(d, a, b, c, k[9], 12, -1958414417);
      c = ff(c, d, a, b, k[10], 17, -42063); b = ff(b, c, d, a, k[11], 22, -1990404162);
      a = ff(a, b, c, d, k[12], 7, 1804603682); d = ff(d, a, b, c, k[13], 12, -40341101);
      c = ff(c, d, a, b, k[14], 17, -1502002290); b = ff(b, c, d, a, k[15], 22, 1236535329);

      a = gg(a, b, c, d, k[1], 5, -165796510); d = gg(d, a, b, c, k[6], 9, -1069501632);
      c = gg(c, d, a, b, k[11], 14, 643717713); b = gg(b, c, d, a, k[0], 20, -373897302);
      a = gg(a, b, c, d, k[5], 5, -701558691); d = gg(d, a, b, c, k[10], 9, 38016083);
      c = gg(c, d, a, b, k[15], 14, -660478335); b = gg(b, c, d, a, k[4], 20, -405537848);
      a = gg(a, b, c, d, k[9], 5, 568446438); d = gg(d, a, b, c, k[14], 9, -1019803690);
      c = gg(c, d, a, b, k[3], 14, -187363961); b = gg(b, c, d, a, k[8], 20, 1163531501);
      a = gg(a, b, c, d, k[13], 5, -1444681467); d = gg(d, a, b, c, k[2], 9, -51403784);
      c = gg(c, d, a, b, k[7], 14, 1735328473); b = gg(b, c, d, a, k[12], 20, -1926607734);

      a = hh(a, b, c, d, k[5], 4, -378558); d = hh(d, a, b, c, k[8], 11, -2022574463);
      c = hh(c, d, a, b, k[11], 16, 1839030562); b = hh(b, c, d, a, k[14], 23, -35309556);
      a = hh(a, b, c, d, k[1], 4, -1530992060); d = hh(d, a, b, c, k[4], 11, 1272893353);
      c = hh(c, d, a, b, k[7], 16, -155497632); b = hh(b, c, d, a, k[10], 23, -1094730640);
      a = hh(a, b, c, d, k[13], 4, 681279174); d = hh(d, a, b, c, k[0], 11, -358537222);
      c = hh(c, d, a, b, k[3], 16, -722521979); b = hh(b, c, d, a, k[6], 23, 76029189);
      a = hh(a, b, c, d, k[9], 4, -640364487); d = hh(d, a, b, c, k[12], 11, -421815835);
      c = hh(c, d, a, b, k[15], 16, 530742520); b = hh(b, c, d, a, k[2], 23, -995338651);

      a = ii(a, b, c, d, k[0], 6, -198630844); d = ii(d, a, b, c, k[7], 10, 1126891415);
      c = ii(c, d, a, b, k[14], 15, -1416354905); b = ii(b, c, d, a, k[5], 21, -57434055);
      a = ii(a, b, c, d, k[12], 6, 1700485571); d = ii(d, a, b, c, k[3], 10, -1894986606);
      c = ii(c, d, a, b, k[10], 15, -1051523); b = ii(b, c, d, a, k[1], 21, -2054922799);
      a = ii(a, b, c, d, k[8], 6, 1873313359); d = ii(d, a, b, c, k[15], 10, -30611744);
      c = ii(c, d, a, b, k[6], 15, -1560198380); b = ii(b, c, d, a, k[13], 21, 1309151649);
      a = ii(a, b, c, d, k[4], 6, -145523070); d = ii(d, a, b, c, k[11], 10, -1120210379);
      c = ii(c, d, a, b, k[2], 15, 718787259); b = ii(b, c, d, a, k[9], 21, -343485551);

      x[0] = add32(a, x[0]); x[1] = add32(b, x[1]);
      x[2] = add32(c, x[2]); x[3] = add32(d, x[3]);
    }

    const bytes = new TextEncoder().encode(str);
    const n = bytes.length;
    const stateArr = [1732584193, -271733879, -1732584194, 271733878];
    let i;
    const block = new Int32Array(16);
    for (i = 64; i <= n; i += 64) {
      for (let j = 0; j < 16; j++) {
        const k = i - 64 + j * 4;
        block[j] = bytes[k] | (bytes[k + 1] << 8) | (bytes[k + 2] << 16) | (bytes[k + 3] << 24);
      }
      md5cycle(stateArr, block);
    }
    const tail = new Uint8Array(64);
    const rem = n - (i - 64);
    for (let j = 0; j < rem; j++) tail[j] = bytes[i - 64 + j];
    tail[rem] = 0x80;
    if (rem > 55) {
      for (let j = 0; j < 16; j++) block[j] = tail[j * 4] | (tail[j * 4 + 1] << 8) | (tail[j * 4 + 2] << 16) | (tail[j * 4 + 3] << 24);
      md5cycle(stateArr, block);
      tail.fill(0);
    }
    for (let j = 0; j < 14; j++) block[j] = tail[j * 4] | (tail[j * 4 + 1] << 8) | (tail[j * 4 + 2] << 16) | (tail[j * 4 + 3] << 24);
    block[14] = (n * 8) >>> 0;
    block[15] = Math.floor((n * 8) / 0x100000000);
    md5cycle(stateArr, block);

    const hex = '0123456789abcdef';
    let out = '';
    for (const val of stateArr) {
      for (let b = 0; b < 4; b++) {
        const byte = (val >>> (b * 8)) & 0xff;
        out += hex[byte >> 4] + hex[byte & 15];
      }
    }
    return out;
  }

  // --- Formatting & UI helpers ---
  function money(v) {
    const n = Number(v || 0);
    return n.toLocaleString('vi-VN') + ' ₫';
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(message, ok = true) {
    const area = $('toastArea');
    const div = document.createElement('div');
    div.className = `toast ${ok ? 'ok' : 'err'}`;
    div.textContent = message;
    area.appendChild(div);
    setTimeout(() => div.remove(), 4000);
  }

  function addApiLog(method, url, status, reqBody, resBody) {
    const list = $('apiLogList');
    const item = document.createElement('details');
    item.className = 'log-item';
    const ok = status >= 200 && status < 300;
    const summary = document.createElement('summary');
    summary.innerHTML = `<span>${esc(method)} ${esc(url)}</span><span style="color:${ok ? '#15803d' : '#b91c1c'}">${status || 'ERR'}</span>`;
    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify({ request: reqBody ?? null, response: resBody ?? null }, null, 2);
    item.appendChild(summary);
    item.appendChild(pre);
    list.prepend(item);
    while (list.children.length > 25) list.lastChild.remove();
  }

  async function api(url, options = {}) {
    const method = options.method || 'GET';
    const headers = { ...(options.headers || {}) };
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    if (state.token && !options.skipAuth) headers.Authorization = `Bearer ${state.token}`;

    const reqBody = options.body;
    let res;
    let data = null;
    try {
      res = await fetch(url, {
        method,
        headers,
        body: reqBody !== undefined ? JSON.stringify(reqBody) : undefined,
      });
      const text = await res.text();
      try { data = text ? JSON.parse(text) : null; } catch { data = text; }
      addApiLog(method, url, res.status, reqBody, data);
      if (res.status === 401 && !options.skipAuth) {
        logout('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại.');
        throw new Error('Unauthorized (401)');
      }
      if (!res.ok) {
        const msg = (data && data.message) ? (Array.isArray(data.message) ? data.message.join(', ') : data.message) : `HTTP ${res.status}`;
        throw new Error(msg);
      }
      return data;
    } catch (err) {
      if (!res) addApiLog(method, url, 0, reqBody, { error: err.message });
      throw err;
    }
  }

  function setPill(service, up) {
    const el = document.querySelector(`.pill[data-service="${service}"]`);
    if (!el) return;
    el.classList.toggle('up', up);
    el.classList.toggle('down', !up);
  }

  async function checkServices() {
    const checks = [
      ['auth', `${SERVICES.auth}/hello`],
      ['product', `${SERVICES.product}/`],
      ['order', `${SERVICES.order}/`],
      ['report', `${SERVICES.report}/reports/orders`],
    ];
    await Promise.all(checks.map(async ([name, url]) => {
      try {
        const res = await fetch(url, {
          headers: state.token ? { Authorization: `Bearer ${state.token}` } : {},
        });
        setPill(name, res.status < 500);
      } catch {
        setPill(name, false);
      }
    }));
  }

  function syncAuthUI() {
    const loggedIn = Boolean(state.token);
    $('loginSection').classList.toggle('hidden', loggedIn);
    $('appSection').classList.toggle('hidden', !loggedIn);
    $('logoutBtn').classList.toggle('hidden', !loggedIn);
    $('userLabel').textContent = loggedIn ? `Xin chào, ${state.userName || 'admin'}` : 'Chưa đăng nhập';
  }

  function logout(msg) {
    state.token = '';
    state.userName = '';
    localStorage.removeItem('soa_token');
    localStorage.removeItem('soa_user');
    syncAuthUI();
    if (msg) {
      $('loginError').textContent = msg;
      $('loginError').classList.remove('hidden');
    }
  }

  // --- Tab 1: Products & Cart ---
  async function loadProducts() {
    const products = await api(`${SERVICES.product}/products`);
    state.products = Array.isArray(products) ? products : [];
    renderProducts();
    renderCart();
  }

  function renderProducts() {
    const tbody = $('productsTableBody');
    if (!state.products.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">Chưa có sản phẩm nào. Nhấn "+ Thêm sản phẩm" để tạo mới.</td></tr>';
      return;
    }
    tbody.innerHTML = state.products.map((p) => `
      <tr>
        <td>#${p.id}</td>
        <td>
          <strong>${esc(p.name)}</strong>
          ${p.description ? `<div class="muted">${esc(p.description)}</div>` : ''}
        </td>
        <td>${money(p.price)}</td>
        <td><strong>${p.quantity}</strong></td>
        <td>
          <div class="btn-row">
            <input type="number" class="input-qty" id="buyQty-${p.id}" min="1" max="${p.quantity}" value="1" ${p.quantity < 1 ? 'disabled' : ''} />
            <button class="btn btn-primary btn-sm" data-add-cart="${p.id}" ${p.quantity < 1 ? 'disabled' : ''}>+ Giỏ</button>
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.addCart);
        const qty = Number($(`buyQty-${id}`).value);
        addToCart(id, qty);
      });
    });
  }

  function addToCart(productId, qty) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    if (!Number.isInteger(qty) || qty < 1) {
      toast('Số lượng phải là số nguyên dương', false);
      return;
    }
    const existing = state.cart.find((c) => c.product_id === productId);
    const newQty = (existing ? existing.quantity : 0) + qty;
    if (newQty > product.quantity) {
      toast(`Tồn kho "${product.name}" chỉ còn ${product.quantity}`, false);
      return;
    }
    if (existing) {
      existing.quantity = newQty;
    } else {
      state.cart.push({
        product_id: product.id,
        name: product.name,
        unit_price: Number(product.price),
        quantity: qty,
        max_stock: product.quantity,
      });
    }
    renderCart();
  }

  function renderCart() {
    const empty = $('cartEmpty');
    const content = $('cartContent');
    if (!state.cart.length) {
      empty.classList.remove('hidden');
      content.classList.add('hidden');
      return;
    }
    empty.classList.add('hidden');
    content.classList.remove('hidden');

    const tbody = $('cartTableBody');
    let total = 0;
    tbody.innerHTML = state.cart.map((item, idx) => {
      const lineTotal = item.unit_price * item.quantity;
      total += lineTotal;
      return `
        <tr>
          <td>${esc(item.name)} (#${item.product_id})</td>
          <td>${money(item.unit_price)}</td>
          <td>${item.quantity}</td>
          <td><strong>${money(lineTotal)}</strong></td>
          <td><button class="btn btn-ghost btn-sm" data-rm-cart="${idx}" type="button">✕</button></td>
        </tr>
      `;
    }).join('');
    $('cartTotal').textContent = money(total);

    tbody.querySelectorAll('[data-rm-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart.splice(Number(btn.dataset.rmCart), 1);
        renderCart();
      });
    });
  }

  async function checkout(e) {
    e.preventDefault();
    if (!state.cart.length) return;
    const customer_name = $('custName').value.trim();
    const customer_email = $('custEmail').value.trim();

    try {
      // 1. Tạo đơn hàng qua Order Service (POST /orders)
      const order = await api(`${SERVICES.order}/orders`, {
        method: 'POST',
        body: {
          customer_name,
          customer_email,
          items: state.cart.map((i) => ({ product_id: i.product_id, quantity: i.quantity })),
        },
      });

      // 2. Cập nhật lại số lượng tồn kho trên Product Service (PUT /products/:id)
      for (const item of state.cart) {
        const product = state.products.find((p) => p.id === item.product_id);
        if (product) {
          const remaining = Math.max(0, product.quantity - item.quantity);
          await api(`${SERVICES.product}/products/${item.product_id}`, {
            method: 'PUT',
            body: { quantity: remaining },
          });
        }
      }

      state.cart = [];
      toast(`Đã tạo đơn #${order.id} và cập nhật tồn kho thành công!`);
      await Promise.all([loadProducts(), loadOrders()]);
      switchTab('orders');
      await selectOrder(order.id);
    } catch (err) {
      toast(`Lỗi tạo đơn: ${err.message}`, false);
    }
  }

  // --- Tab 2: Orders & Payment/Shipping ---
  async function loadOrders() {
    const orders = await api(`${SERVICES.order}/orders`);
    state.orders = Array.isArray(orders) ? orders : [];
    renderOrders();
  }

  function renderOrders() {
    const tbody = $('ordersTableBody');
    if (!state.orders.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">Chưa có đơn hàng nào.</td></tr>';
      return;
    }
    tbody.innerHTML = state.orders.map((o) => `
      <tr>
        <td><strong>#${o.id}</strong></td>
        <td>
          ${esc(o.customer_name)}
          <div class="muted">${esc(o.customer_email)}</div>
        </td>
        <td><strong>${money(o.total_amount)}</strong></td>
        <td><span class="badge badge-${esc(o.status)}">${esc(o.status)}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" data-view-order="${o.id}" type="button">Chi tiết</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-view-order]').forEach((btn) => {
      btn.addEventListener('click', () => selectOrder(Number(btn.dataset.viewOrder)));
    });
  }

  async function selectOrder(orderId) {
    const order = await api(`${SERVICES.order}/orders/${orderId}`);
    state.selectedOrder = order;
    const panel = $('orderDetailPanel');
    const isPending = order.status === 'pending';

    const itemsHtml = (order.items || []).map((it) => `
      <tr>
        <td>#${it.product_id}</td>
        <td>${esc(it.product_name)}</td>
        <td>${it.quantity}</td>
        <td>${money(it.unit_price)}</td>
        <td><strong>${money(it.total_price)}</strong></td>
      </tr>
    `).join('');

    const productOptions = state.products
      .filter((p) => p.quantity > 0)
      .map((p) => `<option value="${p.id}">#${p.id} - ${esc(p.name)} (Tồn: ${p.quantity}, Giá: ${money(p.price)})</option>`)
      .join('');

    panel.innerHTML = `
      <div class="card-header">
        <div>
          <h3>Đơn hàng #${order.id} <span class="badge badge-${esc(order.status)}">${esc(order.status)}</span></h3>
          <p class="muted">${esc(order.customer_name)} · ${esc(order.customer_email)}</p>
        </div>
        <strong>Tổng: ${money(order.total_amount)}</strong>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>SP ID</th><th>Tên</th><th>SL</th><th>Đơn giá</th><th>Thành tiền</th></tr></thead>
          <tbody>${itemsHtml}</tbody>
        </table>
      </div>
      ${isPending ? `
        <form id="addOrderItemForm" class="subcard" style="margin-top:14px;">
          <h4>Thêm sản phẩm vào đơn (<code>POST /order_items</code> + trừ tồn kho)</h4>
          <div class="form-row-2">
            <label>Sản phẩm <select id="addItemProductId">${productOptions}</select></label>
            <label>Số lượng <input type="number" id="addItemQty" min="1" value="1" required /></label>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-secondary btn-sm">+ Thêm vào đơn</button>
          </div>
        </form>
        <div class="subcard">
          <h4>Thanh toán &amp; Vận chuyển (Bên thứ 3)</h4>
          <p class="muted">Sau khi hoàn tất thanh toán và giao hàng, cập nhật trạng thái đơn qua <code>PUT /orders/${order.id}</code>.</p>
          <div class="btn-row" style="margin-top:10px;">
            <button id="completeOrderBtn" class="btn btn-success" type="button">Xác nhận Hoàn tất (completed)</button>
            <button id="cancelOrderBtn" class="btn btn-danger btn-sm" type="button">Hủy đơn (cancelled)</button>
          </div>
        </div>
      ` : `
        <div class="alert alert-success" style="margin-top:12px;">
          Đơn hàng đã ở trạng thái <strong>${esc(order.status)}</strong>.
          ${order.status === 'completed' ? 'Bạn có thể chuyển sang tab "3. Tạo báo cáo" để lập báo cáo doanh thu &amp; lợi nhuận.' : ''}
        </div>
      `}
    `;

    if (isPending) {
      $('addOrderItemForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const productId = Number($('addItemProductId').value);
        const qty = Number($('addItemQty').value);
        const product = state.products.find((p) => p.id === productId);
        if (!product || qty > product.quantity) {
          toast('Số lượng vượt quá tồn kho hiện tại', false);
          return;
        }
        try {
          await api(`${SERVICES.order}/order_items`, {
            method: 'POST',
            body: { order_id: order.id, product_id: productId, quantity: qty },
          });
          await api(`${SERVICES.product}/products/${productId}`, {
            method: 'PUT',
            body: { quantity: product.quantity - qty },
          });
          toast(`Đã thêm ${qty}x "${product.name}" vào đơn #${order.id}`);
          await Promise.all([loadProducts(), loadOrders(), selectOrder(order.id)]);
        } catch (err) {
          toast(err.message, false);
        }
      });

      $('completeOrderBtn')?.addEventListener('click', async () => {
        try {
          await api(`${SERVICES.order}/orders/${order.id}`, {
            method: 'PUT',
            body: { status: 'completed' },
          });
          toast(`Đơn #${order.id} đã chuyển sang trạng thái completed!`);
          await Promise.all([loadOrders(), selectOrder(order.id), loadCompletedOrdersForReport()]);
        } catch (err) {
          toast(err.message, false);
        }
      });

      $('cancelOrderBtn')?.addEventListener('click', async () => {
        try {
          await api(`${SERVICES.order}/orders/${order.id}`, {
            method: 'PUT',
            body: { status: 'cancelled' },
          });
          // Hoàn trả tồn kho khi hủy đơn
          for (const it of order.items || []) {
            const p = state.products.find((x) => x.id === it.product_id);
            if (p) {
              await api(`${SERVICES.product}/products/${p.id}`, {
                method: 'PUT',
                body: { quantity: p.quantity + it.quantity },
              });
            }
          }
          toast(`Đã hủy đơn #${order.id} và hoàn lại tồn kho.`);
          await Promise.all([loadProducts(), loadOrders(), selectOrder(order.id)]);
        } catch (err) {
          toast(err.message, false);
        }
      });
    }
  }

  // --- Tab 3: Create Reports ---
  async function loadCompletedOrdersForReport() {
    if (!state.orders.length) await loadOrders();
    const completed = state.orders.filter((o) => o.status === 'completed');
    const select = $('reportOrderSelect');
    if (!completed.length) {
      select.innerHTML = '<option value="">-- Chưa có đơn hàng nào ở trạng thái completed --</option>';
      $('reportOrderDetail').classList.add('hidden');
      return;
    }
    select.innerHTML = '<option value="">-- Chọn đơn hàng completed --</option>' +
      completed.map((o) => `<option value="${o.id}">Đơn #${o.id} - ${esc(o.customer_name)} (${money(o.total_amount)})</option>`).join('');
  }

  async function onSelectReportOrder() {
    const id = Number($('reportOrderSelect').value);
    if (!id) {
      $('reportOrderDetail').classList.add('hidden');
      return;
    }
    const order = await api(`${SERVICES.order}/orders/${id}`);
    state.reportOrderDetail = order;
    $('reportOrderDetail').classList.remove('hidden');

    // Gộp sản phẩm trùng ID nếu có (theo đúng quy tắc nghiệp vụ của Reporting Service)
    const grouped = new Map();
    for (const item of order.items || []) {
      const prev = grouped.get(item.product_id) || {
        product_id: item.product_id,
        product_name: item.product_name,
        total_sold: 0,
        unit_price: Number(item.unit_price),
        revenue: 0,
      };
      prev.total_sold += item.quantity;
      prev.revenue += Number(item.total_price);
      grouped.set(item.product_id, prev);
    }

    const rows = [...grouped.values()];
    $('reportItemsBody').innerHTML = rows.map((r) => {
      const suggestedCost = Math.round(r.unit_price * 0.7);
      return `
        <tr data-rep-pid="${r.product_id}">
          <td>#${r.product_id}</td>
          <td>${esc(r.product_name)}</td>
          <td><strong>${r.total_sold}</strong></td>
          <td>${money(r.unit_price)}</td>
          <td><strong>${money(r.revenue)}</strong></td>
          <td><input type="number" class="input-cost" data-cost-pid="${r.product_id}" min="0" step="100" value="${suggestedCost}" /></td>
          <td id="rep-cost-${r.product_id}"></td>
          <td id="rep-profit-${r.product_id}"></td>
        </tr>
      `;
    }).join('');

    const updatePreview = () => {
      let totalRev = 0;
      let totalCost = 0;
      for (const r of rows) {
        const unitCost = Number(document.querySelector(`[data-cost-pid="${r.product_id}"]`).value || 0);
        const cost = unitCost * r.total_sold;
        const profit = r.revenue - cost;
        totalRev += r.revenue;
        totalCost += cost;
        $(`rep-cost-${r.product_id}`).textContent = money(cost);
        const profitEl = $(`rep-profit-${r.product_id}`);
        profitEl.textContent = money(profit);
        profitEl.style.color = profit >= 0 ? '#15803d' : '#b91c1c';
      }
      const totalProfit = totalRev - totalCost;
      $('reportPreviewSummary').innerHTML = `
        <span>Tổng doanh thu: <strong>${money(totalRev)}</strong></span>
        <span>Tổng chi phí: <strong>${money(totalCost)}</strong></span>
        <span>Tổng lợi nhuận: <strong style="color:${totalProfit >= 0 ? '#15803d' : '#b91c1c'}">${money(totalProfit)}</strong></span>
      `;
    };

    document.querySelectorAll('[data-cost-pid]').forEach((inp) => {
      inp.addEventListener('input', updatePreview);
    });
    updatePreview();
  }

  async function createReports() {
    const order = state.reportOrderDetail;
    if (!order) return;
    const costInputs = [...document.querySelectorAll('[data-cost-pid]')];
    const costs = costInputs.map((inp) => ({
      product_id: Number(inp.dataset.costPid),
      unit_cost: Number(inp.value),
    }));

    try {
      // 1. Tạo báo cáo đơn hàng
      const orderReport = await api(`${SERVICES.report}/reports/orders`, {
        method: 'POST',
        body: { order_id: order.id, costs },
      });

      // 2. Tạo báo cáo cho từng sản phẩm trong đơn
      for (const c of costs) {
        await api(`${SERVICES.report}/reports/products`, {
          method: 'POST',
          body: {
            order_report_id: orderReport.id,
            product_id: c.product_id,
            costs,
          },
        });
      }

      toast(`Đã tạo báo cáo đơn #${orderReport.id} và ${costs.length} báo cáo sản phẩm!`);
      await loadStats();
      switchTab('stats');
    } catch (err) {
      toast(`Lỗi tạo báo cáo: ${err.message}`, false);
    }
  }

  // --- Tab 4: Sales Statistics ---
  async function loadStats() {
    const [orderReports, productReports] = await Promise.all([
      api(`${SERVICES.report}/reports/orders`),
      api(`${SERVICES.report}/reports/products`),
    ]);
    renderOrderReports(orderReports || []);
    renderProductReports(productReports || []);
    renderKpis(orderReports || [], productReports || []);
  }

  function renderKpis(orderReports, productReports) {
    const rev = orderReports.reduce((s, r) => s + Number(r.total_revenue), 0);
    const cost = orderReports.reduce((s, r) => s + Number(r.total_cost), 0);
    const profit = orderReports.reduce((s, r) => s + Number(r.total_profit), 0);
    const sold = productReports.reduce((s, r) => s + Number(r.total_sold), 0);

    $('statsKpis').innerHTML = `
      <div class="kpi"><div class="kpi-label">Số báo cáo đơn</div><div class="kpi-value">${orderReports.length}</div></div>
      <div class="kpi"><div class="kpi-label">Tổng SL đã bán</div><div class="kpi-value">${sold}</div></div>
      <div class="kpi"><div class="kpi-label">Tổng doanh thu</div><div class="kpi-value">${money(rev)}</div></div>
      <div class="kpi"><div class="kpi-label">Tổng chi phí</div><div class="kpi-value">${money(cost)}</div></div>
      <div class="kpi"><div class="kpi-label">Tổng lợi nhuận</div><div class="kpi-value" style="color:${profit >= 0 ? '#15803d' : '#b91c1c'}">${money(profit)}</div></div>
    `;
  }

  function renderOrderReports(rows) {
    const tbody = $('orderReportsBody');
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">Chưa có báo cáo đơn hàng.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map((r) => `
      <tr>
        <td>#${r.id}</td>
        <td>Đơn #${r.order_id}</td>
        <td>${money(r.total_revenue)}</td>
        <td>${money(r.total_cost)}</td>
        <td style="color:${Number(r.total_profit) >= 0 ? '#15803d' : '#b91c1c'}"><strong>${money(r.total_profit)}</strong></td>
      </tr>
    `).join('');
  }

  function renderProductReports(rows) {
    const tbody = $('productReportsBody');
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="7" class="muted">Chưa có báo cáo sản phẩm.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map((r) => `
      <tr>
        <td>#${r.id}</td>
        <td>#${r.order_report_id}</td>
        <td>${esc(r.product_name ?? `SP #${r.product_id}`)}</td>
        <td><strong>${r.total_sold}</strong></td>
        <td>${r.stock_quantity ?? 'N/A'}</td>
        <td>${money(r.revenue)}</td>
        <td style="color:${Number(r.profit) >= 0 ? '#15803d' : '#b91c1c'}"><strong>${money(r.profit)}</strong></td>
      </tr>
    `).join('');
  }

  // --- Navigation ---
  function switchTab(tabName) {
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
    if (tabName === 'create-report') loadCompletedOrdersForReport();
    if (tabName === 'stats') loadStats();
  }

  // --- Event Listeners ---
  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('loginError').classList.add('hidden');
    const userName = $('usernameInput').value.trim();
    const rawPassword = $('passwordInput').value;
    try {
      const res = await api(`${SERVICES.auth}/`, {
        method: 'POST',
        skipAuth: true,
        body: { userName, password: md5(rawPassword) },
      });
      state.token = res.token;
      state.userName = userName;
      localStorage.setItem('soa_token', res.token);
      localStorage.setItem('soa_user', userName);
      syncAuthUI();
      toast('Đăng nhập thành công!');
      await bootstrapData();
    } catch (err) {
      $('loginError').textContent = `Đăng nhập thất bại: ${err.message}`;
      $('loginError').classList.remove('hidden');
    }
  });

  $('logoutBtn').addEventListener('click', () => logout());

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('refreshProductsBtn').addEventListener('click', () => loadProducts().catch((e) => toast(e.message, false)));
  $('toggleNewProductBtn').addEventListener('click', () => $('newProductForm').classList.toggle('hidden'));
  $('newProductForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api(`${SERVICES.product}/products`, {
        method: 'POST',
        body: {
          name: $('npName').value.trim(),
          description: $('npDesc').value.trim(),
          price: Number($('npPrice').value),
          quantity: Number($('npQty').value),
        },
      });
      $('newProductForm').reset();
      $('newProductForm').classList.add('hidden');
      toast('Thêm sản phẩm thành công!');
      await loadProducts();
    } catch (err) {
      toast(err.message, false);
    }
  });

  $('clearCartBtn').addEventListener('click', () => { state.cart = []; renderCart(); });
  $('checkoutForm').addEventListener('submit', checkout);
  $('refreshOrdersBtn').addEventListener('click', () => loadOrders().catch((e) => toast(e.message, false)));
  $('refreshReportOrdersBtn').addEventListener('click', () => loadOrders().then(loadCompletedOrdersForReport).catch((e) => toast(e.message, false)));
  $('reportOrderSelect').addEventListener('change', () => onSelectReportOrder().catch((e) => toast(e.message, false)));
  $('createReportsBtn').addEventListener('click', createReports);

  $('refreshStatsBtn').addEventListener('click', () => loadStats().catch((e) => toast(e.message, false)));
  $('findOrderReportBtn').addEventListener('click', async () => {
    const id = Number($('searchOrderReportId').value);
    if (!id) return loadStats();
    try {
      const one = await api(`${SERVICES.report}/reports/orders/${id}`);
      renderOrderReports([one]);
    } catch (err) { toast(err.message, false); }
  });
  $('findProductReportBtn').addEventListener('click', async () => {
    const id = Number($('searchProductReportId').value);
    if (!id) return loadStats();
    try {
      const one = await api(`${SERVICES.report}/reports/products/${id}`);
      renderProductReports([one]);
    } catch (err) { toast(err.message, false); }
  });

  $('clearLogBtn').addEventListener('click', () => { $('apiLogList').innerHTML = ''; });

  async function bootstrapData() {
    await checkServices();
    if (!state.token) return;
    try {
      await Promise.all([loadProducts(), loadOrders(), loadStats()]);
    } catch (err) {
      toast(`Không thể tải dữ liệu ban đầu: ${err.message}`, false);
    }
  }

  syncAuthUI();
  bootstrapData();
})();
