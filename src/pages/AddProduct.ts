// src/pages/AddProduct.ts - Add Product + Auto Post to Affiliate Profile

export const AddProduct = `
<div style="min-height:100vh;background:#f8f9fb;font-family:Inter,system-ui;color:#111;padding-bottom:40px">
  <div style="background:#111;color:#fff;padding:16px;display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:10">
    <button onclick="location.hash='#seller-dashboard'" style="background:#fff;color:#111;border:none;width:36px;height:36px;border-radius:50%;font-size:18px;cursor:pointer">←</button>
    <div><div style="font-weight:800;font-size:16px">Add Product</div><div style="font-size:12px;opacity:.7">It will appear in your store + profile</div></div>
  </div>
  <div style="padding:16px;max-width:520px;margin:0 auto">
    <div style="background:#fff;border:1px solid #eee;border-radius:16px;padding:16px">
      <label style="font-size:12px;font-weight:700">Product Name *</label>
      <input id="ap-name" placeholder="e.g. Wireless Earbuds" style="width:100%;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin:6px 0 14px;box-sizing:border-box;font-size:14px;outline:none" />
      <label style="font-size:12px;font-weight:700">Price (FCFA) *</label>
      <input id="ap-price" type="number" placeholder="e.g. 15000" style="width:100%;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin:6px 0 14px;box-sizing:border-box;font-size:14px;outline:none" />
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div><label style="font-size:12px;font-weight:700">Category</label><select id="ap-category" style="width:100%;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin:6px 0 14px;font-size:14px"><option>Electronics</option><option>Fashion</option><option>Beauty</option><option>Phones</option><option>Home</option><option>Books</option><option>Sports</option><option>Auto</option></select></div>
        <div><label style="font-size:12px;font-weight:700">Stock</label><input id="ap-stock" type="number" value="10" style="width:100%;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin:6px 0 14px;box-sizing:border-box;font-size:14px;outline:none" /></div>
      </div>
      <label style="font-size:12px;font-weight:700">Product Image *</label>
      <div id="ap-preview-box" style="width:100%;height:180px;border:2px dashed #d1d5db;border-radius:12px;background:#f9fafb;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;margin:6px 0 10px;overflow:hidden">
        <div id="ap-empty" style="padding:20px"><div style="font-size:32px">🖼️</div><div style="font-weight:700;font-size:13px;margin-top:8px">No image yet</div><div style="font-size:12px;color:#888">Upload from your phone or paste a link below</div></div>
        <img id="ap-preview" style="width:100%;height:100%;object-fit:cover;display:none" />
      </div>
      <label for="ap-file" style="display:block;text-align:center;background:#111;color:#fff;padding:12px;border-radius:10px;font-weight:700;font-size:13px;cursor:pointer">📁 Upload from Device</label>
      <input id="ap-file" type="file" accept="image/*" style="display:none" />
      <div style="text-align:center;font-size:12px;color:#888;margin:10px 0">— OR paste link —</div>
      <input id="ap-image" placeholder="Paste image link - https://..." style="width:100%;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin:0 0 14px;box-sizing:border-box;font-size:14px;outline:none" />
      <label style="font-size:12px;font-weight:700;display:block">Description</label>
      <textarea id="ap-desc" rows="3" placeholder="Describe your product..." style="width:100%;padding:12px;border:1px solid #e5e7eb;border-radius:10px;margin:6px 0 14px;box-sizing:border-box;font-size:14px;outline:none"></textarea>
      <button id="ap-save" style="width:100%;background:#111;color:#fff;border:none;padding:14px;border-radius:12px;font-weight:800;font-size:14px;cursor:pointer">Save Product →</button>
      <button onclick="location.hash='#seller-dashboard'" style="width:100%;background:#fff;border:1px solid #e5e7eb;padding:12px;border-radius:12px;font-weight:700;margin-top:10px;cursor:pointer">Cancel</button>
      <div id="ap-msg" style="font-size:13px;text-align:center;margin-top:10px;color:#dc2626"></div>
    </div>
  </div>
</div>
`

export function initAddProduct() {
  const nameEl = document.getElementById('ap-name') as HTMLInputElement
  const priceEl = document.getElementById('ap-price') as HTMLInputElement
  const catEl = document.getElementById('ap-category') as HTMLSelectElement
  const stockEl = document.getElementById('ap-stock') as HTMLInputElement
  const imageEl = document.getElementById('ap-image') as HTMLInputElement
  const fileEl = document.getElementById('ap-file') as HTMLInputElement
  const descEl = document.getElementById('ap-desc') as HTMLTextAreaElement
  const preview = document.getElementById('ap-preview') as HTMLImageElement
  const emptyBox = document.getElementById('ap-empty')
  const msg = document.getElementById('ap-msg')
  let finalImage = ''
  function showImage(src: string) {
    finalImage = src
    preview.src = src
    preview.style.display = 'block'
    if (emptyBox) emptyBox.style.display = 'none'
  }
  fileEl?.addEventListener('change', () => {
    const file = fileEl.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => { showImage(reader.result as string); if (imageEl) imageEl.value = '' }
    reader.readAsDataURL(file)
  })
  imageEl?.addEventListener('input', () => { if (imageEl.value.trim()) showImage(imageEl.value.trim()) })
  document.getElementById('ap-save')?.addEventListener('click', () => {
    const name = nameEl.value.trim()
    const price = Number(priceEl.value)
    const image = finalImage || imageEl.value.trim()
    if (!name) { if (msg) msg.textContent = 'Please enter product name'; return }
    if (!price || price <= 0) { if (msg) msg.textContent = 'Please enter a valid price'; return }
    if (!image) { if (msg) msg.textContent = 'Please upload an image or paste a link'; return }

    const profile = JSON.parse(localStorage.getItem('ayra_profile') || 'null')
    const user = JSON.parse(localStorage.getItem('ayra_user') || 'null')
    const sellerName = profile?.name || user?.name || 'AYRA Seller'
    const affCode = (sellerName || '').toString().replace(/\s+/g,'').toLowerCase()
    const affLink = 'https://ayra-store.vercel.app/?ref=' + affCode

    const newProduct = {
      id: Date.now(),
      name, price,
      category: catEl.value,
      stock: Number(stockEl.value) || 0,
      image,
      description: descEl.value.trim(),
      sellerName,
      rating: 4.6, reviews: 0,
      createdAt: new Date().toISOString()
    }
    const products = JSON.parse(localStorage.getItem('ayra_products') || '[]')
    products.push(newProduct)
    localStorage.setItem('ayra_products', JSON.stringify(products))

    // AUTO POST to Affiliate Profile
    const posts = JSON.parse(localStorage.getItem('ayra_posts') || '[]')
    posts.unshift({
      text: '🛍️ New Product: ' + name + ' - ' + price.toLocaleString() + ' FCFA',
      image: image,
      product: { name, image, price, affLink: affLink + '&product=' + newProduct.id },
      productId: newProduct.id,
      time: Date.now(),
      likes: 0, liked: false, shares: 0, comments: []
    })
    localStorage.setItem('ayra_posts', JSON.stringify(posts))

    alert('Product saved + posted to your profile!')
    location.hash = '#seller-dashboard'
  })
}