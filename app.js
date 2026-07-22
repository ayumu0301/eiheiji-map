const categories = ['すべて', ...new Set(facilities.map(f => f.category))];
let activeCategory = 'すべて';
let query = '';

const map = L.map('map').setView([36.095, 136.323], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const markers = new Map();
const listEl = document.getElementById('facilityList');
const filtersEl = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');

function iconFor(category) {
  const colors = {
    "災害避難施設": "#16a34a",
    "高齢者福祉": "#2563eb",
    "障害者福祉": "#7c3aed",
    "児童福祉": "#dc2626",
    "子育て支援": "#dc2626",
    "社会福祉協議会": "#d97706",
    "地域福祉・相談窓口": "#d97706"
  };

  return L.divIcon({
    className: "custom-marker",
    html: `<span style="background:${colors[category] || '#666'}"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  });
}
function popupHtml(f) {
  return `
    <div class="popup">
      <strong>${f.name}</strong>
      <p><b>分類：</b>${f.category}</p >
      <p><b>住所：</b>${f.address}</p >
      ${f.phone ? `<p><b>TEL：</b>${f.phone}</p >` : ''}
      ${f.hours ? `<p><b>営業時間：</b>${f.hours}</p >` : ''}
      ${f.service ? `<p><b>業務内容：</b>${f.service}</p >` : ''}
      ${f.targetArea ? `<p><b>対象地区：</b>${f.targetArea}</p >` : ''}
      ${f.description ? `<p>${f.description}</p >` : ''}
      ${f.url ? `
<p>
  <a href="${f.url}" target="_blank" rel="noopener noreferrer">
    🌐 公式サイト
  </a>
</p>
` : ''}
    </div>
  `;
}

function filteredFacilities() {
  return facilities.filter(f => {
    const categoryOk = activeCategory === 'すべて' || f.category === activeCategory;
    const text = `${f.name} ${f.address} ${f.description} ${f.category}`.toLowerCase();
    const queryOk = text.includes(query.toLowerCase());
    return categoryOk && queryOk;
  });
}

function renderFilters() {
  filtersEl.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = cat;
    btn.className = cat === activeCategory ? 'active' : '';
    btn.onclick = () => { activeCategory = cat; render(); };
    filtersEl.appendChild(btn);
  });
}

function renderMarkers(items) {
  markers.forEach(marker => map.removeLayer(marker));
  markers.clear();
  items.forEach(f => {
    const marker = L.marker([f.lat, f.lng], { icon: iconFor(f.category) })
      .addTo(map)
      .bindPopup(popupHtml(f));
    markers.set(f.id, marker);
  });
}

function renderList(items) {
  listEl.innerHTML = '';
  if (!items.length) {
    listEl.innerHTML = '<p class="empty">該当する施設がありません。</p>';
    return;
  }
  items.forEach(f => {
    const item = document.createElement('button');
    item.className = 'facility-item';
    const colors = {
  "災害避難施設": "#16a34a",      // 绿色
  "高齢者福祉": "#2563eb",        // 蓝色
  "障害者福祉": "#7c3aed",        // 紫色
  "子育て支援": "#ec4899",        // 粉色
  "児童福祉": "#dc2626",          // 红色
  "社会福祉協議会": "#d97706",    // 橙色
  "地域福祉・相談窓口": "#d97706"
};

item.innerHTML = `
  <span style="color:${colors[f.category] || '#2563eb'};">
    ${f.category}
  </span>
  <strong>${f.name}</strong>
  <small>${f.address}</small>
`;
    item.onclick = () => {
      map.setView([f.lat, f.lng], 15);
      markers.get(f.id).openPopup();
    };
    listEl.appendChild(item);
  });
}

function render() {
  renderFilters();
  const items = filteredFacilities();
  renderMarkers(items);
  renderList(items);
}

searchInput.addEventListener('input', e => {
  query = e.target.value;
  render();
});

render();

setTimeout(() => {
  map.invalidateSize();
}, 300);

window.addEventListener('load', () => {
  map.invalidateSize();
});

function createStatsBox() {
  const stats = {};

  facilities.forEach(f => {
    stats[f.category] = (stats[f.category] || 0) + 1;
  });

  const total = facilities.length;

  const box = L.control({ position: "topleft" });

  box.onAdd = function () {
    const div = L.DomUtil.create("div", "stats-box");

    let html = `
      <strong>永平寺町福祉マップ</strong><br>
      <hr>
    `;

const colors = {
  "災害避難施設": "#16a34a",      // 绿色
  "高齢者福祉": "#2563eb",        // 蓝色
  "障害者福祉": "#7c3aed",        // 紫色
  "子育て支援": "#ec4899",        // 粉色
  "児童福祉": "#dc2626",          // 红色
  "社会福祉協議会": "#d97706",    // 橙色
  "地域福祉・相談窓口": "#d97706" // 橙色
};

Object.keys(stats).forEach(category => {
  html += `
    <span style="color:${colors[category] || '#333'}; font-weight:bold;">
      ${category}
    </span>：${stats[category]}件<br>
  `;
});
    html += `<hr>合計：${total}施設`;

    div.innerHTML = html;
    return div;
  };

  box.addTo(map);
}

createStatsBox();