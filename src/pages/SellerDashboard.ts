// src/pages/SellerDashboard.ts - AYRA Seller Dashboard Step 1 + 2 FIXED
// Store: AYRA | Start: 0 FCFA | Payments: MTN MoMo + Orange Money

export const SellerDashboard = `
<div style="min-height:100vh;background:#fff;font-family:Inter,system-ui;color:#111;padding-bottom:90px">
  <!-- Header -->
  <div style="background:#111;color:#fff;padding:16px 16px 20px;position:sticky;top:0;z-index:10">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;align-items:center;gap:10px">
        <button onclick="location.hash='#home'" style="background:#fff;color:#111;border:none;width:36px;height:36px;border-radius:50%;font-size:18px;cursor:pointer">←</button>
        <div>
          <div style="font-weight:800;font-size:18px;letter-spacing:1px">AYRA</div>
          <div style="font-size:12px;opacity:.7">Seller Dashboard</div>
        </div>
      </div>
      <button onclick="location.hash='#add-product'" style="background:#fff;color:#111;border:none;padding:10px 14px;border-radius:999px;font-weight:700;font-size:13px;cursor:pointer">+ Add Product</button>
    </div>
    <div style="margin-top:14px;display:flex;gap:6px">
      <span style="background:#FFCB05;color:#111;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:700">MTN MoMo ✓</span>
      <span style="background:#FF7900;color:#fff;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:700">Orange Money ✓</span>
    </div>
  </div>

  <!-- Stats -->
  <div style="padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
    <div style="border:1px solid #eee;border-radius:16px;padding:14px">
      <div style="font-size:12px;color:#888">Total Revenue</div>
      <div id="dash-revenue" style="font-size:20px;font-weight:800;margin-top:4px">0 FCFA</div>
      <div style="font-size:11px;color:#888">Real sales only</div>
    </div>
    <div style="border:1px solid #eee;border-radius:16px;padding:14px">
      <div style="font-size:12px;color:#888">Total Orders</div>
      <div id="dash-orders" style="font-size:20px;font-weight:800;margin-top:4px">0</div>
      <div style="font-size:11px;color:#888">All time</div>
    </div>
    <div style="border:1px solid #eee;border-radius:16px;padding:14px">
      <div style="font-size:12px;color:#888">Products Live</div>
      <div id="dash-products" style="font-size:20px;font-weight:800;margin-top:4px">0</div>
      <div style="font-size:11px;color:#888">In your store</div>
    </div>
    <div style="border:1px solid #eee;border-radius:16px;padding:14px">
      <div style="font-size:12px;color:#888">Pending Orders</div>
      <div id="dash-pending" style="font-size:20px;font-weight:800;margin-top:4px;color:#FF7900">0</div>
      <div style="font-size:11px;color:#888">Needs action</div>
    </div>
  </div>

  <!-- My Products -->
  <div style="padding:0 16px">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h3 style="font-size:16px;margin:0">My Products</h3>
      <span onclick="location.hash='#add-product'" style="font-size:12px;color:#111;font-weight:700;cursor:pointer">+ Add →</span>
    </div>
    <div id="dash-products-list"></div>
  </div>

  <!-- Recent Orders -->
  <div style="padding:16px 16px 0">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h3 style="font-size:16px;margin:0">Recent Orders</h3>
      <span style="font-size:12px;color:#888">Last 5</span>
    </div>
    <div id="dash-recent"></div>
  </div>

  <!-- Quick Actions -->
  <div style="padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
    <button onclick="location.hash='#add-product'" style="background:#111;color:#fff;border:none;padding:14px;border-radius:14px;font-weight:700;cursor:pointer">+ Add Product</button>
    <button onclick="location.hash='#seller-dashboard'" style="background:#f5f5f5;border:1px solid #eee;padding:14px;border-radius:14px;font-weight:700;cursor:pointer">View Orders</button>
    <button onclick="location.hash='#affiliate-profile'" style="background:#f5f5f5;border:1px solid #eee;padding:14px;border-radius:14px;font-weight:700;cursor:pointer">Wallet & Payouts</button>
    <button onclick="location.hash='#affiliate-profile'" style="background:#f5f5f5;border:1px solid #eee;padding:14px;border-radius:14px;font-weight:700;cursor:pointer">My Profile</button>
  </div>
</div>
`

export function initSellerDashboard() {
  const products = JSON.parse(localStorage.getItem('ayra_products') || '[]')
  const orders = JSON.parse(localStorage.getItem('ayra_orders') || '[]')
  const revenue = orders.reduce((sum: number, o: any) => sum + (o.total || 0), 0)
  const pending = orders.filter((o: any) => o.status === 'Pending').length

  const revEl = document.getElementById('dash-revenue')
  const ordEl = document.getElementById('dash-orders')
  const prodEl = document.getElementById('dash-products')
  const pendEl = document.getElementById('dash-pending')
  const recentEl = document.getElementById('dash-recent')
  const prodListEl = document.getElementById('dash-products-list')

  if (revEl) revEl.textContent = revenue.toLocaleString() + ' FCFA'
  if (ordEl) ordEl.textContent = String(orders.length)
  if (prodEl) prodEl.textContent = String(products.length)
  if (pendEl) pendEl.textContent = String(pending)

  if (prodListEl) {
    if (products.length === 0) {
      prodListEl.innerHTML = `
        <div style="text-align:center;border:1px dashed #ddd;border-radius:16px;padding:20px 16px;margin-top:12px">
          <p style="font-weight:700;margin:0 0 4px">No products yet</p>
          <p style="font-size:13px;color:#888;margin:0 0 14px">Add your first product to start selling</p>
          <button onclick="location.hash='#add-product'" style="background:#111;color:#fff;border:none;padding:11px 18px;border-radius:999px;font-weight:700;cursor:pointer">Add Your First Product</button>
        </div>`
    } else {
      prodListEl.innerHTML = products.map((p: any) => `
        <div style="display:flex;gap:12px;border:1px solid #eee;border-radius:14px;padding:12px;margin-top:10px;align-items:center">
          <img src="${p.image}" style="width:56px;height:56px;object-fit:cover;border-radius:10px;background:#f5f5f5" />
          <div style="flex:1"><b style="font-size:14px">${p.name}</b><div style="font-size:12px;color:#888">${p.category} • Stock: ${p.stock}</div></div>
          <div style="text-align:right"><b>${Number(p.price).toLocaleString()} FCFA</b><div><button class="del-prod" data-id="${p.id}" style="background:none;border:none;color:#ef4444;font-size:12px;font-weight:700;cursor:pointer;margin-top:4px">Delete</button></div></div>
        </div>
      `).join('')
      prodListEl.querySelectorAll('.del-prod').forEach((btn: any) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id')
          const filtered = products.filter((x: any) => String(x.id) !== String(id))
          localStorage.setItem('ayra_products', JSON.stringify(filtered))
          location.reload()
        })
      })
    }
  }

  if (recentEl) {
    if (orders.length === 0) {
      recentEl.innerHTML = `
        <div style="text-align:center;border:1px dashed #ddd;border-radius:16px;padding:28px 16px;margin-top:12px">
          <div style="font-size:32px">🛍️</div>
          <p style="font-weight:700;margin:10px 0 4px">No orders yet</p>
          <p style="font-size:13px;color:#888;margin:0 0 14px">Share your store link to get your first sale</p>
          <button onclick="location.hash='#add-product'" style="background:#111;color:#fff;border:none;padding:11px 18px;border-radius:999px;font-weight:700;cursor:pointer">Add Your First Product</button>
        </div>`
    } else {
      recentEl.innerHTML = orders.slice(0, 5).map((o: any) => `
        <div style="display:flex;justify-content:space-between;border:1px solid #eee;border-radius:14px;padding:12px;margin-top:10px">
          <div><b>${o.customer || 'Customer'}</b><div style="font-size:12px;color:#888">${o.items?.length || 1} item(s) • ${o.payment || 'MoMo'}</div></div>
          <div style="text-align:right"><b>${o.total} FCFA</b><div style="font-size:11px;color:#FF7900">${o.status}</div></div>
        </div>
      `).join('')
    }
  }
}