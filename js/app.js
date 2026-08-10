/* app.js — önyükleme, marka başlığı, sekme yönlendirme. */

/* Görünen label'lar modül diline uyarlandı; route id'leri (activate/deep-link/hash)
   DEĞİŞMEDİ — bkz. NAVIGATION_ARCHITECTURE.md §5. */
const TABS = [
  {id:"exec",     label:"Ana Sayfa", render:renderExec},
  {id:"heatmap",  label:"Yedekleme Yönetimi", render:renderHeatmap},
  {id:"detail",   label:"Kritik Pozisyonlar", render:renderDetail},
  {id:"talent",   label:"Yetenek Havuzu", render:renderTalent},
  {id:"discovery",label:"Aday Keşfi", render:renderDiscovery},
  {id:"actions",  label:"Aksiyonlar", render:renderActions},
];

/* Sidebar ikonları — satır içi SVG (harici ikon kütüphanesi/CDN YOK). Dekoratiftir;
   menü öğesinin erişilebilir adı metinden gelir. */
const TAB_ICONS = {
  exec:      `<svg viewBox="0 0 24 24"><path d="M3 10.5 12 4l9 6.5"/><path d="M5 10v10h14V10"/></svg>`,
  heatmap:   `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  detail:    `<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/></svg>`,
  talent:    `<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 8.5a3 3 0 0 1 0 5"/><path d="M18 20a4.6 4.6 0 0 0-2.3-4"/></svg>`,
  discovery: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>`,
  actions:   `<svg viewBox="0 0 24 24"><path d="M4 6.5h11M4 12h11M4 17.5h7"/><path d="m17 15.5 2 2 3-3.5"/></svg>`,
};

function renderTabs(active){
  const bar = document.getElementById("tabbar");
  bar.innerHTML = TABS.map(t => {
    const on = t.id === active;
    return `<button data-id="${t.id}" class="${on?"active":""}"${on?' aria-current="page"':""}>
      <span class="nav-ico" aria-hidden="true">${TAB_ICONS[t.id]||""}</span>
      <span class="nav-txt">${esc(t.label)}</span></button>`;
  }).join("");
  bar.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => activate(btn.getAttribute("data-id"));
  });
}

function activate(id){
  const tab = TABS.find(t=>t.id===id) || TABS[0];
  renderTabs(tab.id);
  const view = document.getElementById("view");
  view.innerHTML = "";
  try { tab.render(view); }
  catch(err){ view.innerHTML = `<div class="note err">Ekran çizilemedi: ${esc(err.message)}</div>`;
              console.error(err); }
  window.scrollTo({top:0, behavior:"instant"});
  if(history.replaceState) history.replaceState(null,"","#"+tab.id);
}

/* KPI drill-down → belirli pozisyonu Pozisyon & Yedek Detayı'nda aç. */
function openInDetail(positionIndex){
  window.__pendingDetail = positionIndex;
  window.__detailContext = null;
  activate("detail");
}

/* Heatmap drill-down → temsil pozisyonu + geldiğimiz Firma/Seviye/lens bağlamı. */
function openInDetailContext(ctx){
  window.__pendingDetail = ctx.positionIndex;
  window.__detailContext = ctx;   // {firma, seviye, lens, positionIndex}
  activate("detail");
}

async function boot(){
  try {
    await loadAllData();
  } catch(err){
    document.getElementById("view").innerHTML =
      `<div class="note err">Veri yüklenemedi: ${esc(err.message)}<br>
       Yerel test için <code>python -m http.server</code> ile çalıştırın (file:// üzerinden fetch engellenir).</div>`;
    console.error(err);
    return;
  }
  const initial = (location.hash || "").replace("#","");
  activate(TABS.some(t=>t.id===initial) ? initial : "exec");
}

document.addEventListener("DOMContentLoaded", boot);
